// Secret scanner: the tracked source, the entire git history and the built site.
// Usage: node scripts/scan-secrets.mjs   (exit 1 on any finding)
// Matches are reported by file and rule with the value masked, so running it never
// prints a secret into a terminal or a CI log.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const RULES = [
  ["Private key", /-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP |ENCRYPTED )?PRIVATE KEY-----/],
  ["AWS access key", /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/],
  ["GitHub token", /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{36,}\b|\bgithub_pat_[A-Za-z0-9_]{60,}\b/],
  ["Google API key", /\bAIza[0-9A-Za-z_-]{35}\b/],
  ["Stripe secret key", /\b(?:sk|rk)_(?:live|test)_[0-9A-Za-z]{16,}\b/],
  ["Stripe webhook secret", /\bwhsec_[0-9A-Za-z]{20,}\b/],
  ["Slack token", /\bxox[abprs]-[0-9A-Za-z-]{10,}\b/],
  ["Anthropic/OpenAI key", /\bsk-(?:ant-|proj-)?[A-Za-z0-9_-]{32,}\b/],
  ["Supabase/JWT service key", /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/],
  ["Database URL with password", /\b(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?|redis):\/\/[^\s:@/]+:[^\s@/]+@/],
  ["Hard-coded credential", /\b(?:api[_-]?key|secret|password|passwd|token|client[_-]?secret)\b\s*[:=]\s*["'][^"'\s]{12,}["']/i],
];
const SKIP = /(^|\/)(node_modules|\.git)\/|package-lock\.json$|THIRD_PARTY_LICENSES\.md$|\.(webp|png|jpe?g|gif|avif|woff2?|ttf|ico|pdf)$/i;
const findings = [];
const mask = (s) => (s.length <= 8 ? "****" : `${s.slice(0, 4)}…${s.slice(-2)} (${s.length} chars)`);
function scan(where, text) {
  for (const [rule, re] of RULES) {
    const m = text.match(new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g"));
    if (m) for (const v of new Set(m)) findings.push({ where, rule, value: mask(v) });
  }
}
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 1 << 30 });

// 1. Tracked files in the working tree.
const tracked = git("ls-files").split("\n").filter((f) => f && !SKIP.test(f));
for (const f of tracked) if (existsSync(path.join(root, f))) scan(f, readFileSync(path.join(root, f), "utf8"));

// 2. Every blob ever committed, on every branch (catches secrets deleted later).
const blobs = new Map();
for (const line of git("rev-list", "--objects", "--all").split("\n")) {
  const [sha, ...name] = line.split(" ");
  const file = name.join(" ");
  if (sha && file && !SKIP.test(file)) blobs.set(sha, file);
}
for (const [sha, file] of blobs) {
  try {
    scan(`history:${file}@${sha.slice(0, 7)}`, git("cat-file", "-p", sha));
  } catch {}
}

// 3. Files that must never be committed.
const forbidden = git("log", "--all", "--name-only", "--pretty=format:").split("\n").filter((f) => /(^|\/)\.env(\.|$)|\.(pem|key|p12|pfx|map)$|(backup|progress).*\.json$/i.test(f) && !/\.env\.example$/.test(f));
for (const f of new Set(forbidden)) findings.push({ where: `history:${f}`, rule: "Forbidden file committed", value: "-" });

// 4. The built site that gets published.
const dist = path.join(root, "dist");
if (existsSync(dist)) {
  const walk = (d) => readdirSync(d).flatMap((n) => (statSync(path.join(d, n)).isDirectory() ? walk(path.join(d, n)) : [path.join(d, n)]));
  for (const f of walk(dist)) {
    const rel = path.relative(root, f).replaceAll("\\", "/");
    if (/\.map$/.test(f)) findings.push({ where: rel, rule: "Source map in build", value: "-" });
    else if (/(^|\/)\.env/.test(rel)) findings.push({ where: rel, rule: "Env file in build", value: "-" });
    else if (!SKIP.test(rel)) scan(rel, readFileSync(f, "utf8"));
  }
}

console.log(`Scanned ${tracked.length} tracked files, ${blobs.size} historical blobs${existsSync(dist) ? " and dist/" : ""}.`);
if (findings.length) {
  console.table(findings);
  process.exit(1);
}
console.log("No secrets found.");
