// Makes the web copies in public/images/photos from the originals in assets/photography.
import { readdirSync, rmSync, mkdirSync } from "node:fs";
import sharp from "sharp";

// The home hero photograph, then the second supplied set (assets/photography/set2/<key>.webp).
const hero = { peaks: "assets/photography/Golden Sunrise Over Rugged Mountain Peaks-1.png" };
const set = Object.fromEntries(readdirSync("assets/photography/set2").map((f) => [f.replace(/\.webp$/, ""), `assets/photography/set2/${f}`]));

rmSync("public/images/photos", { recursive: true, force: true });
mkdirSync("public/images/photos", { recursive: true });
const all = { ...hero, ...set };
for (const [key, file] of Object.entries(all)) {
  await sharp(file).resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`public/images/photos/${key}.webp`);
}
console.log(`prepare-photos: wrote ${Object.keys(all).length} images.`);
