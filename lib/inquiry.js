export const MAX_LENGTHS = {
  name: 100,
  email: 200,
  company: 200,
  service: 100,
  budget: 100,
  timeline: 100,
  message: 2000,
  selected_day: 20,
  selected_slot: 20,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const SLOT_RE = /^\d{1,2}:\d{2}\s?(EST|EDT)$/;

export function cleanString(value, max) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export function validateInquiry(body) {
  const name = cleanString(body.name, MAX_LENGTHS.name);
  const email = cleanString(body.email, MAX_LENGTHS.email);
  const selectedDay = cleanString(body.selected_day, MAX_LENGTHS.selected_day);
  const selectedSlot = cleanString(body.selected_slot, MAX_LENGTHS.selected_slot);

  if (!name || !email || !EMAIL_RE.test(email)) {
    return { error: "A valid name and email are required.", status: 400 };
  }
  if (selectedDay && !DAY_RE.test(selectedDay)) {
    return { error: "Invalid selected day.", status: 400 };
  }
  if (selectedSlot && !SLOT_RE.test(selectedSlot)) {
    return { error: "Invalid selected time slot.", status: 400 };
  }

  return {
    data: {
      name,
      email,
      company: cleanString(body.company, MAX_LENGTHS.company),
      service: cleanString(body.service, MAX_LENGTHS.service),
      budget: cleanString(body.budget, MAX_LENGTHS.budget),
      timeline: cleanString(body.timeline, MAX_LENGTHS.timeline),
      message: cleanString(body.message, MAX_LENGTHS.message),
      selected_day: selectedDay,
      selected_slot: selectedSlot,
    },
  };
}
