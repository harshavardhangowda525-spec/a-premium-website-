// Builds the static site in /out, with every photo resized to the widths next/image asks for.
import { execSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { parse } from "node:path";
import sharp from "sharp";

execSync("npx next build", { stdio: "inherit", env: { ...process.env, STATIC_EXPORT: "1" } });

const widths = [256, 384, 640, 1080, 1600];
mkdirSync("out/img", { recursive: true });
await Promise.all(
  readdirSync("public/images").flatMap((file) =>
    widths.map((w) =>
      sharp(`public/images/${file}`).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`out/img/${parse(file).name}-${w}.webp`),
    ),
  ),
);
rmSync("out/images", { recursive: true, force: true });

// Keep the demo out of search results until the clinic approves it: set ALLOW_INDEXING=1 at launch.
const noindex = process.env.ALLOW_INDEXING === "1" ? "" : "/*\n  X-Robots-Tag: noindex\n";
writeFileSync("out/_headers", `${noindex}/_next/static/*\n  Cache-Control: public, max-age=31536000, immutable\n/img/*\n  Cache-Control: public, max-age=86400\n`);
