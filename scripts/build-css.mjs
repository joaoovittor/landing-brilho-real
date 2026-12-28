import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const cssDirectory = resolve(projectRoot, "css");
const entryPath = resolve(cssDirectory, "style.css");
const entry = await readFile(entryPath, "utf8");
const imports = [...entry.matchAll(/@import\s+url\(["']?([^"')]+)["']?\);?/g)];

if (imports.length === 0) {
  throw new Error("No CSS module imports found in css/style.css.");
}

let bundled = entry;
for (const match of imports) {
  const modulePath = resolve(cssDirectory, match[1]);
  if (!modulePath.startsWith(`${cssDirectory}\\`) && !modulePath.startsWith(`${cssDirectory}/`)) {
    throw new Error(`CSS import is outside the css directory: ${match[1]}`);
  }
  bundled = bundled.replace(match[0], await readFile(modulePath, "utf8"));
}

function minifyCss(css) {
  let output = "";
  let quote = "";
  let pendingSpace = false;
  let inComment = false;

  for (let index = 0; index < css.length; index += 1) {
    const character = css[index];
    const nextCharacter = css[index + 1];

    if (inComment) {
      if (character === "*" && nextCharacter === "/") {
        inComment = false;
        index += 1;
        pendingSpace = true;
      }
      continue;
    }

    if (quote) {
      output += character;
      if (character === "\\" && nextCharacter) {
        output += nextCharacter;
        index += 1;
      } else if (character === quote) {
        quote = "";
      }
      continue;
    }

    if (character === "/" && nextCharacter === "*") {
      inComment = true;
      index += 1;
      continue;
    }

    if (character === '"' || character === "'") {
      if (pendingSpace && output && !/[{;,]$/.test(output)) output += " ";
      pendingSpace = false;
      quote = character;
      output += character;
      continue;
    }

    if (/\s/.test(character)) {
      pendingSpace = true;
      continue;
    }

    if (pendingSpace && output && !/[{};,]$/.test(output) && !/[{};,]/.test(character)) {
      output += " ";
    }
    pendingSpace = false;
    output += character;
  }

  if (inComment || quote) {
    throw new Error("Unterminated CSS comment or string.");
  }

  return output.trim();
}

const outputPath = resolve(cssDirectory, "style.min.css");
await writeFile(outputPath, `${minifyCss(bundled)}\n`, "utf8");
console.log(`Built ${outputPath}`);
