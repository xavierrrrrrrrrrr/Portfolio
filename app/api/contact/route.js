import { NextResponse } from "next/server";
import { tryInsertInquiry, getAllInquiries } from "@/lib/db";
import { validateInquiry } from "@/lib/inquiry";

// Simple in-memory rate limit: 5 submissions per IP per hour.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000;
const hits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT) {
    hits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  hits.set(ip, timestamps);
  return false;
}

function clientIp(req) {
  const forwarded = req.headers.get("x-forwarded-for");
  return (forwarded ? forwarded.split(",")[0].trim() : null) || "unknown";
}

export async function POST(req) {
  try {
    const body = await req.json();

    // Honeypot: bots fill the hidden "website" field — fake success, no write.
    if (body.website) {
      return NextResponse.json({
        success: true,
        reference: "#XB-INQ-0000",
        message: "Client inquiry successfully recorded in database.",
      });
    }

    if (isRateLimited(clientIp(req))) {
      return NextResponse.json(
        { error: "Too many submissions. Please try again later." },
        { status: 429 }
      );
    }

    const { data, error, status } = validateInquiry(body);
    if (error) {
      return NextResponse.json({ error }, { status });
    }

    const insertedId = await tryInsertInquiry(data);

    if (insertedId === null) {
      return NextResponse.json(
        { error: "That date and time slot is already booked." },
        { status: 409 }
      );
    }

    return NextResponse.json({
      success: true,
      id: insertedId,
      reference: `#XB-INQ-${String(insertedId).padStart(4, "0")}`,
      message: "Client inquiry successfully recorded in database.",
    });
  } catch (error) {
    console.error("Failed to record inquiry:", error);
    return NextResponse.json(
      { error: "Internal server error while saving inquiry." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    // Only expose booking fields — never client PII.
    const bookings = (await getAllInquiries()).map((inq) => ({
      id: inq.id,
      selected_day: inq.selected_day,
      selected_slot: inq.selected_slot,
      created_at: inq.created_at,
    }));
    return NextResponse.json({
      success: true,
      count: bookings.length,
      inquiries: bookings,
    });
  } catch (error) {
    console.error("Failed to fetch inquiries:", error);
    return NextResponse.json(
      { error: "Internal server error while fetching inquiries." },
      { status: 500 }
    );
  }
}
