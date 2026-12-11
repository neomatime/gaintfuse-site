// Small web copies of the logo icon (the original in public/brand is kept untouched).
// The footer mask and the favicon only need a few KiB; the full PNG is over 200 KiB.
import sharp from "sharp";

const src = "public/brand/logo-icon.png";
await sharp(src).resize({ width: 288 }).webp({ quality: 85, alphaQuality: 90 }).toFile("public/brand/logo-icon-mask.webp");
await sharp(src).resize({ width: 96 }).png({ compressionLevel: 9, palette: true }).toFile("public/brand/logo-icon-favicon.png");
console.log("brand icons written");
