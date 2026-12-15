// Export and import of the student's local data (progress lives only in this browser).
const KEY = "pharma-study.v1";

export function downloadBackup(state) {
  const blob = new Blob([JSON.stringify({ app: "medsprout", version: 1, exportedAt: new Date().toISOString(), data: state }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `medsprout-progress-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Returns the data object or throws with a readable message. */
export async function readBackup(file) {
  if (file.size > 5_000_000) throw new Error("That file is too large to be a MedSprout backup.");
  let json;
  try {
    json = JSON.parse(await file.text());
  } catch {
    throw new Error("That file is not valid JSON.");
  }
  const data = json?.app === "medsprout" ? json.data : json;
  const ok = data && typeof data === "object" && typeof data.lectures === "object" && typeof data.answers === "object" && typeof data.cards === "object" && Array.isArray(data.days);
  if (!ok) throw new Error("That file is not a MedSprout backup.");
  return data;
}

export { KEY };
