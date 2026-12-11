// Derives a high-resolution alpha mask of the word "GIANTFUSE" (no icon, no strapline) from
// the supplied logo, for the oversized footer signature. Shapes are unchanged: crop, upscale,
// crisp the edges. Replace with a vector master when the client supplies one.
import sharp from "sharp";

const source = "public/brand/logo-horizontal.png";
const ICON_ENDS = 209; // empty column between the icon and the lettering
const { width, height } = await sharp(source).metadata();

const cropped = await sharp(source).extract({ left: ICON_ENDS, top: 0, width: width - ICON_ENDS, height }).png().toBuffer();
const tight = await sharp(cropped).trim({ threshold: 10 }).png().toBuffer();
// Keep the first band of inked rows: the strapline sits below a fully transparent gap.
const rows = await sharp(tight).extractChannel("alpha").raw().toBuffer({ resolveWithObject: true });
const inked = (y) => rows.data.subarray(y * rows.info.width, (y + 1) * rows.info.width).some((a) => a > 40);
let nameHeight = 1;
while (nameHeight < rows.info.height && inked(nameHeight)) nameHeight++;
if (nameHeight === rows.info.height) throw new Error("No gap found above the strapline.");
const name = await sharp(tight).extract({ left: 0, top: 0, width: rows.info.width, height: nameHeight }).png().toBuffer();
const trimmed = await sharp(name).trim({ threshold: 10 }).png().toBuffer();
const alpha = await sharp(trimmed).extractChannel("alpha").resize({ width: 2400, kernel: "lanczos3" }).linear(2.2, -150).raw().toBuffer({ resolveWithObject: true });

const info = await sharp({ create: { width: alpha.info.width, height: alpha.info.height, channels: 3, background: "#ffffff" } })
  .joinChannel(alpha.data, { raw: { width: alpha.info.width, height: alpha.info.height, channels: 1 } })
  .webp({ quality: 80, alphaQuality: 90 })
  .toFile("public/brand/wordmark-mask.webp");
console.log(`wordmark-mask.webp ${info.width}x${info.height} ${Math.round(info.size / 1024)} KiB`);
