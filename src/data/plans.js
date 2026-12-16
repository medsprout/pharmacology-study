// MedSprout Premium configuration.
// No payment provider is connected, so nothing can be bought and no payment can succeed.
// To launch Premium: connect a provider (for example Stripe Checkout), set PAYMENTS_ENABLED,
// fill in the prices and choose which lectures require Premium.

export const PAYMENTS_ENABLED = false;

// Real prices only. null renders as "Not announced".
export const PRICES = { monthly: null, annual: null };

// Lecture ids that require Premium. Empty: every lecture is free.
export const PREMIUM_LECTURES = [];

// What each plan includes. "planned" marks features that do not exist yet.
export const FEATURES = [
  { label: "Every pharmacology lecture with its slides", free: true, premium: true },
  { label: "Arabic explanation for every section", free: true, premium: true },
  { label: "Spaced-repetition flashcards", free: true, premium: true },
  { label: "Question bank and timed exam simulation", free: true, premium: true },
  { label: "Study planner and learning analytics", free: true, premium: true },
  { label: "New subjects and academic years as they are added", free: false, premium: "planned" },
  { label: "Offline access on phone and tablet", free: false, premium: "planned" },
  { label: "Printable revision sheets per lecture", free: false, premium: "planned" },
];

// The student's plan. Without verified payments everyone is on Free.
export function currentPlan() {
  return { id: "free", label: "Free", status: "active" };
}

export function isLocked(lectureId) {
  return PREMIUM_LECTURES.includes(lectureId) && currentPlan().id !== "premium";
}
