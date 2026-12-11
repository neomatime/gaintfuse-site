// Makes the web copies in public/images/photos from the originals in assets/photography.
import { existsSync, readdirSync } from "node:fs";
import sharp from "sharp";

const photos = {
  peaks: "Golden Sunrise Over Rugged Mountain Peaks-1",
  ridge: "Golden Ridge Above Misty Mountains-3",
  clouds: "Golden Ridge Above the Clouds-2",
  layers: "Golden Sunrise Over Layered Mountain Ranges-6",
  dawn: "Golden Sunrise Over Rugged Mountain Ridges-4",
  summit: "Golden Light Over Misty Mountain Ridges-3",
  valleys: "Golden Mist Over Mountain Valleys-1",
  cliffs: "Golden Mist Over Rugged Peaks-2",
  highlands: "Golden-Hour Mountain Ridges and Mist-5",
  horizon: "Misty Mountain Layers at Sunset-4",
  mine: "Golden Hour Open-Pit Mine Panorama-2",
  quarry: "Golden Veins at Quarry’s Edge-4",
  stone: "Golden Veins in Jagged Stone-1",
  overlook: "Cantilevered Concrete Overlook at Sunrise-5",
  glass: "Modern Glass Facade at Golden Hour-4",
  arc: "Monumental Concrete Arc at Sunset-1",
  curves: "Monumental Curves at Golden Hour-3",
  concrete: "Sculptural Concrete in Teal Light-6",
  sail: "Sunlit Concrete Horizons-2",
  city: "architecture",
  markets: "global-markets",
  logistics: "mining-logistics",
  alpine: "mountain",
  ore: "ore-processing",
  energy: "renewable-energy",
};

const originals = readdirSync("assets/photography");
for (const [key, name] of Object.entries(photos)) {
  const file = originals.find((f) => f.replace(/\.[a-z]+$/i, "") === name);
  if (!file || !existsSync(`assets/photography/${file}`)) throw new Error(`Missing original: ${name}`);
  await sharp(`assets/photography/${file}`).resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`public/images/photos/${key}.webp`);
}
console.log(`prepare-photos: wrote ${Object.keys(photos).length} images.`);
