import { test } from "node:test";
import assert from "node:assert/strict";
import { validateInquiry } from "./inquiry.js";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  company: "Analytical Engines",
  service: "Full-Stack",
  message: "Hello",
  selected_day: "2026-12-01",
  selected_slot: "10:30 EST",
};

test("accepts a valid inquiry", () => {
  const res = validateInquiry(valid);
  assert.equal(res.error, undefined);
  assert.equal(res.data.email, "ada@example.com");
});

test("rejects missing name", () => {
  const res = validateInquiry({ ...valid, name: "" });
  assert.equal(res.status, 400);
});

test("rejects invalid email", () => {
  const res = validateInquiry({ ...valid, email: "not-an-email" });
  assert.equal(res.status, 400);
});

test("rejects malformed selected_day", () => {
  const res = validateInquiry({ ...valid, selected_day: "Dec 1" });
  assert.equal(res.status, 400);
});

test("rejects malformed selected_slot", () => {
  const res = validateInquiry({ ...valid, selected_slot: "25:99 XYZ" });
  assert.equal(res.status, 400);
});

test("allows empty booking fields", () => {
  const res = validateInquiry({ ...valid, selected_day: "", selected_slot: "" });
  assert.equal(res.error, undefined);
});

test("truncates oversized fields", () => {
  const res = validateInquiry({ ...valid, message: "x".repeat(5000) });
  assert.equal(res.data.message.length, 2000);
});
