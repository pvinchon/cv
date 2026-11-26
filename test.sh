#!/usr/bin/env bash
# Prints index.html to PDF the way Chrome would, extracts its text like an ATS
# would, and checks nothing got lost or scrambled. Needs Chrome, poppler, node.
set -euo pipefail
cd "$(dirname "$0")"

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

# Tailwind compiles in the browser, so give the page time to fetch and render.
"$CHROME" --headless --disable-gpu --no-pdf-header-footer --virtual-time-budget=15000 \
  --print-to-pdf="$tmp/cv.pdf" "file://$PWD/index.html" 2>/dev/null

pdftotext "$tmp/cv.pdf" "$tmp/cv.txt"
pages=$(pdfinfo "$tmp/cv.pdf" | awk '/^Pages:/ {print $2}')

node - "$tmp/cv.txt" "$pages" <<'EOF'
const fs = require("fs");
const [, , txtPath, pages] = process.argv;
eval(fs.readFileSync("content.js", "utf8").replace("const cv", "globalThis.cv"));

// Collapse whitespace and curly quotes so wrapping doesn't cause false failures.
const norm = (s) => s.replace(/<[^>]+>/g, "").replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
const text = norm(fs.readFileSync(txtPath, "utf8"));

const failures = [];
const has = (s, what) => text.includes(norm(s)) || failures.push(`missing ${what}: ${s}`);

has(cv.name, "name");
has(cv.email, "email");
has(cv.phone, "phone");

for (const e of [...cv.experience.entries, ...cv.projects.entries]) {
  has(e.name, "company");
  if (e.role) has(e.role, `role at ${e.name}`);
  // Dates must follow their own entry's heading, not another entry's.
  const dates = `${e.from} - ${e.to}`;
  const d = text.indexOf(dates);
  const heading = text.lastIndexOf(norm(e.name), d);
  if (d < 0 || heading < 0 || d - heading > 200)
    failures.push(`dates ${dates} not next to ${e.name}`);
}

if (+pages > 2) failures.push(`${pages} pages, expected 2 at most`);

if (failures.length) {
  console.error(failures.map((f) => `FAIL ${f}`).join("\n"));
  process.exit(1);
}
console.log(`OK: ${pages} pages, every name, role, date and contact detail parsed.`);
EOF
