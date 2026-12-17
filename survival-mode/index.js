/**
 * The Survival Mode subject index.
 *
 * This is the only list the app reads. To add a subject:
 *   1. make its folder under survival-mode/
 *   2. put its summary markdown inside
 *   3. add a row here
 *
 * `path`      the markdown file, relative to survival-mode/
 * `slug`      the URL: /survival/<slug>
 * `lectureId` the lecture this summary condenses. It supplies the subject's questions and the
 *             link back to the full notes, and lets `npm run build:survival` regenerate the
 *             markdown from the lecture. Omit it for a standalone summary with no lecture.
 */
export const subjects = [
  { slug: "antidepressants", title: "Antidepressants", path: "antidepressants/summary.md", lectureId: "antidepressants" },
  { slug: "antipsychotics", title: "Antipsychotics", path: "antipsychotics/summary.md", lectureId: "antipsychotics" },
  { slug: "anxiolytics", title: "Anxiolytics and Hypnotics", path: "anxiolytics/summary.md", lectureId: "anxiolytics" },
  { slug: "parkinson", title: "Parkinson's Disease", path: "parkinson/summary.md", lectureId: "parkinsons" },
  { slug: "alzheimer", title: "Alzheimer's Disease and MS", path: "alzheimer/summary.md", lectureId: "alzheimers-ms" },
  { slug: "opioids", title: "Opioids", path: "opioids/summary.md", lectureId: "opioids" },
  { slug: "anesthetics-1", title: "General Anesthetics", path: "anesthetics/part-1.md", lectureId: "anesthetics-1" },
  { slug: "anesthetics-2", title: "Local and Regional Anesthetics", path: "anesthetics/part-2.md", lectureId: "anesthetics-2" },
  { slug: "diuretics", title: "Diuretics", path: "diuretics/summary.md", lectureId: "diuretics" },
  { slug: "heart-failure", title: "Heart Failure", path: "heart-failure/summary.md", lectureId: "heart-failure" },
  { slug: "arrhythmia-1", title: "Arrhythmias", path: "arrhythmia/part-1.md", lectureId: "arrhythmias" },
  { slug: "arrhythmia-2", title: "Antiarrhythmic Drugs", path: "arrhythmia/part-2.md", lectureId: "arrhythmias-2" },
  { slug: "hyperlipidemia", title: "Hyperlipidemia", path: "hyperlipidemia/summary.md", lectureId: "hyperlipidemia" },
  { slug: "anemia", title: "Anemia", path: "anemia/summary.md", lectureId: "anemia" },
  { slug: "anticoagulants", title: "Anticoagulants", path: "anticoagulants/summary.md", lectureId: "anticoagulants" },
];

export const subjectBySlug = Object.fromEntries(subjects.map((s) => [s.slug, s]));
