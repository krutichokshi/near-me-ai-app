// Runs before every commit. Stops the commit if it contains a secret file or something that looks like a key.
import { execFileSync } from "node:child_process";

const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8", maxBuffer: 100 * 1024 * 1024 });

const SECRET_FILES = /(^|\/)(\.env($|\.(?!example$))|.*\.(pem|p12|key)$|credentials.*\.json$)/i;

const SECRET_TEXT = [
  ["Google API key", /AIza[\w-]{35}/],
  ["AWS access key", /\b(AKIA|ASIA)[A-Z0-9]{16}\b/],
  ["GitHub token", /\b(gh[pousr]_\w{36,}|github_pat_\w{50,})/],
  ["sk- style API key", /\bsk-[\w-]{20,}/],
  ["private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  [
    "key, token or password with a value",
    /(api[_-]?key|secret|token|password)["']?\s*[:=]\s*["']?(?=[\w+/=-]*\d)[\w+/=-]{16,}/i,
  ],
];

const problems = [];
const files = git("diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z")
  .split("\0")
  .filter(Boolean);

for (const file of files) {
  if (SECRET_FILES.test(file)) {
    problems.push(`${file}: this kind of file must stay on your computer`);
    continue;
  }
  if (file === "package-lock.json") continue; // long package checksums look like keys
  git("show", `:${file}`)
    .split("\n")
    .forEach((line, i) => {
      const found = SECRET_TEXT.find(([, pattern]) => pattern.test(line));
      if (found) problems.push(`${file}:${i + 1}: looks like a ${found[0]}`);
    });
}

if (problems.length) {
  console.error("\nCommit stopped. Possible secret found:\n");
  problems.forEach((p) => console.error(`  ${p}`));
  console.error("\nMove the value to .env.local, which Git ignores, then commit again.\n");
  process.exit(1);
}
