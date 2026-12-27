// Yorum bekçisi: 3 satırı aşan ya da türünü söylemeyen çok satırlı yorum lint adımını durdurur.
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const roots = ["app", "scripts", ".github"];
const extensions = /\.(tsx?|css|m?js|yml)$/;
const labels = /(Neden|Kısıt|Ölçüm|Reddedilen):/;
const maxLines = 3;

async function sourceFiles() {
  const files = (await readdir(".")).filter((name) => extensions.test(name));
  for (const root of roots) {
    for (const entry of await readdir(root, { recursive: true, withFileTypes: true })) {
      if (entry.isFile() && extensions.test(entry.name)) files.push(join(entry.parentPath, entry.name));
    }
  }
  return files;
}

function commentBlocks(text, lineMarker) {
  const lines = text.split("\n").map((line) => line.trim());
  const blocks = [];
  for (let start = 0; start < lines.length; start++) {
    let end = start;
    if (lines[start].startsWith(lineMarker)) {
      while (lines[end + 1]?.startsWith(lineMarker)) end++;
    } else if (/^\{?\/\*/.test(lines[start])) {
      while (end < lines.length - 1 && !lines[end].includes("*/")) end++;
    } else {
      continue;
    }
    blocks.push({ line: start + 1, size: end - start + 1, first: lines[start] });
    start = end;
  }
  return blocks;
}

const problems = [];
let count = 0;
for (const file of await sourceFiles()) {
  for (const block of commentBlocks(await readFile(file, "utf-8"), file.endsWith(".yml") ? "#" : "//")) {
    count++;
    if (block.size > maxLines) problems.push(`${file}:${block.line} yorum ${block.size} satır (en çok ${maxLines})`);
    else if (block.size > 1 && !block.first.startsWith("/**") && !labels.test(block.first)) {
      problems.push(`${file}:${block.line} çok satırlı yorum türünü söylemiyor (Neden, Kısıt, Ölçüm, Reddedilen)`);
    }
  }
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`check_comments: ${count} yorum uygun`);
