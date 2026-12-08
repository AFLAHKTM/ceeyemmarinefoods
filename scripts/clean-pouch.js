const sharp = require('sharp');

async function cleanPouch() {
  const { data, info } = await sharp('public/images/hero-pouch.jpg')
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;

  // Let's create an alpha mask based on color distance from the black/espresso background #100B06
  // Background color around corners:
  // Let's sample the 4 corners
  const bgR = 16, bgG = 11, bgB = 6;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      // Distance from black / dark background
      const dist = Math.sqrt((r - 10)**2 + (g - 7)**2 + (b - 4)**2);

      // Also x coordinates outside the pouch (pouch is roughly from x = 120 to 780, y = 80 to 1100)
      if (x < 110 || x > 790 || y < 65 || y > 1140) {
        data[idx + 3] = 0;
      } else if (dist < 22) {
        data[idx + 3] = 0;
      } else if (dist < 40) {
        data[idx + 3] = Math.round(255 * ((dist - 22) / 18));
      } else {
        data[idx + 3] = 255;
      }
    }
  }

  await sharp(data, { raw: { width, height, channels } })
    .png()
    .toFile('public/images/hero-pouch-clean.png');

  console.log('Cleaned pouch saved to public/images/hero-pouch-clean.png');
}

cleanPouch().catch(console.error);
