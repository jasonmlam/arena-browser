// Fails the build if the bundled output contains anything that looks like a
// credential. main.js is distributed publicly, so it must never contain secrets.
import fs from "fs";

const files = process.argv.slice(2).length ? process.argv.slice(2) : ["main.js"];
const patterns = [
  [/apify_api_[A-Za-z0-9]{20,}/, "Apify API token"],
  [/sk-[A-Za-z0-9_-]{20,}/, "API secret key"],
  [/gh[pousr]_[A-Za-z0-9]{30,}/, "GitHub token"],
  [/AKIA[0-9A-Z]{16}/, "AWS access key"],
  [/AIza[0-9A-Za-z_-]{35}/, "Google API key"],
];

let failed = false;
for (const file of files) {
  if (!fs.existsSync(file)) continue;
  const text = fs.readFileSync(file, "utf-8");
  for (const [re, label] of patterns) {
    if (re.test(text)) {
      console.error(`✖ ${file} contains what looks like a ${label}. Refusing to ship it.`);
      failed = true;
    }
  }
}
if (failed) process.exit(1);
console.log(`✔ No secrets found in ${files.join(", ")}`);
