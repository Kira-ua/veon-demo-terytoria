// Creates web masters in src/assets from the client's originals (../audit/assets, 0.2–6 MB each).
// Originals never enter the site; sharp drops EXIF/GPS by default. Run: npm run images
import sharp from "sharp";
import path from "node:path";

const from = path.resolve("..", "audit", "assets");
const to = path.resolve("src", "assets");
const jpg = { quality: 88, mozjpeg: true, chromaSubsampling: "4:4:4" };

const plain = { "work-5": 1900, "work-4": 1300, "work-1": 900, "work-2": 900, "work-3": 900, "work-6": 900, "work-7": 900, "work-8": 900, "work-9": 900, hero: 2200 };
for (const [name, width] of Object.entries(plain)) {
  await sharp(path.join(from, `${name}.jpg`)).rotate().resize({ width }).toColorspace("srgb").jpeg(jpg).toFile(path.join(to, `${name === "hero" ? "hall" : name}.jpg`));
}
// Portraits: head and shoulders (concept 8.1: 150 % width, −26 % left, −62 % up at a 480 × 420 window).
const crops = {
  "team-1": { left: 223, top: 440, width: 856, height: 860 },
  "team-3": { left: 223, top: 440, width: 856, height: 860 },
  interior: { left: 0, top: 150, width: 1685, height: 2250 },
};
for (const [name, region] of Object.entries(crops)) {
  await sharp(path.join(from, `${name}.jpg`)).extract(region).resize({ width: 1300, withoutEnlargement: true }).jpeg(jpg).toFile(path.join(to, `${name}.jpg`));
}
await sharp(path.join(from, "logo.png")).resize({ width: 640 }).png({ compressionLevel: 9 }).toFile(path.join(to, "logo.png"));
// Favicon: the circled «А» cut from the client's logo, on the page's dark field.
const mark = await sharp(path.join(from, "logo.png")).extract({ left: 1310, top: 0, width: 292, height: 292 }).resize(52, 52).toBuffer();
await sharp({ create: { width: 64, height: 64, channels: 4, background: "#0A0705" } }).composite([{ input: mark }]).png().toFile(path.resolve("public", "favicon.png"));
// Share picture 1200 × 630: the first-screen portrait with its contour and the client's logo on the studio field.
{
  const W = 1200, H = 630, w = 640, h = Math.round((w * 4512) / 3000), top = 130;
  const left = W - w;
  const k = w / 1000;
  const fade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${H}"><defs><linearGradient id="g"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".22" stop-color="#fff"/></linearGradient></defs><rect width="${w}" height="${H}" fill="url(#g)"/></svg>`);
  const line = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" fill="none"><path transform="translate(${left} ${-top}) scale(${k})" stroke="#F7F8FB" stroke-width="${4 / k}" d="M-3000 478H198C235 473 280 456 310 440C350 420 395 408 440 403C480 400 515 401 547 415C549 440 540 475 528 508L512 556C550 558 590 568 612 586C634 606 650 640 660 690"/></svg>`);
  const scaled = await sharp(path.join(from, "work-5.jpg")).rotate().resize(w, h).toBuffer();
  const portrait = await sharp(scaled).extract({ left: 0, top, width: w, height: H }).composite([{ input: fade, blend: "dest-in" }]).png().toBuffer();
  const logo = await sharp(path.join(from, "logo.png")).resize({ width: 500 }).toBuffer();
  await sharp({ create: { width: W, height: H, channels: 3, background: "#5A5D6B" } })
    .composite([{ input: portrait, left, top: 0 }, { input: line }, { input: logo, left: 64, top: 300 }])
    .jpeg({ quality: 84, mozjpeg: true }).toFile(path.resolve("public", "og.jpg"));
}
