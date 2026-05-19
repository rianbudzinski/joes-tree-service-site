import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const viewsDir = path.join(root, "src/views");

for (const file of fs.readdirSync(viewsDir).filter((f) => f.endsWith(".tsx"))) {
  const filePath = path.join(viewsDir, file);
  let src = fs.readFileSync(filePath, "utf8");
  if (!src.includes("<img")) continue;

  if (!src.includes("staticSrc")) {
    src = `import { staticSrc } from "@/lib/utils";\n${src}`;
  }

  src = src.replace(/<img([^>]*?)\ssrc=\{([^}]+)\}/g, (match, attrs, value) => {
    if (value.includes("staticSrc(")) return match;
    return `<img${attrs} src={staticSrc(${value.trim()})}`;
  });

  fs.writeFileSync(filePath, src);
  console.log("fixed", file);
}
