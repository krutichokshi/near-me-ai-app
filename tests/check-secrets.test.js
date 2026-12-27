/** @jest-environment node */
import { spawnSync, execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const script = path.resolve("scripts/check-secrets.mjs");
// Git sets these while running a commit; the test needs its own separate repository.
const env = Object.fromEntries(
  Object.entries(process.env).filter(([name]) => !name.startsWith("GIT_")),
);
let dir;

function check(file, text) {
  writeFileSync(path.join(dir, file), text);
  execFileSync("git", ["add", "-f", file], { cwd: dir, env });
  return spawnSync("node", [script], { cwd: dir, env, encoding: "utf8" });
}

beforeEach(() => {
  dir = mkdtempSync(path.join(tmpdir(), "secrets-"));
  execFileSync("git", ["init", "-q"], { cwd: dir, env });
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

// The fake keys are joined from pieces so this file doesn't trip the check itself.
test.each([
  ["a Google key in code", "map.js", `const k = "${"AI" + "za"}${"a1".repeat(17)}b";`],
  ["a password with a value", "db.js", `${"pass" + "word"} = "abcd1234efgh5678"`],
  ["an .env.local file", ".env.local", "ANYTHING=1"],
])("stops a commit with %s", (_, file, text) => {
  const result = check(file, text);
  expect(result.status).toBe(1);
  expect(result.stderr).toContain(file);
});

test("allows code that reads the key from the environment", () => {
  const result = check("map.js", "const apiKey = process.env.GOOGLE_MAPS_API_KEY;");
  expect(result.status).toBe(0);
});
