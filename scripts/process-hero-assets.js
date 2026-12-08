const sharp = require('sharp');
const fs = require('fs');

async function processImage(inputPath, outputPath, threshold = 35) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const width = info.width;
  const height = info.height;
  const channels = info.channels; // 4 (RGBA)

  // Visited array for flood fill from edges
  const visited = new Uint8Array(width * height);
  const queue = [];

  // Helper to get index
  const getIdx = (x, y) => (y * width + x);

  // Check if pixel at (x, y) is dark (background)
  const isDark = (x, y) => {
    const p = (y * width + x) * channels;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    // Luminance or max channel
    return Math.max(r, g, b) < threshold;
  };

  // Add all border pixels that are dark to queue
  for (let x = 0; x < width; x++) {
    if (isDark(x, 0)) { queue.push([x, 0]); visited[getIdx(x, 0)] = 1; }
    if (isDark(x, height - 1)) { queue.push([x, height - 1]); visited[getIdx(x, height - 1)] = 1; }
  }
  for (let y = 0; y < height; y++) {
    if (isDark(0, y)) { queue.push([0, y]); visited[getIdx(0, y)] = 1; }
    if (isDark(width - 1, y)) { queue.push([width - 1, y]); visited[getIdx(width - 1, y)] = 1; }
  }

  // BFS Flood fill
  let head = 0;
  while (head < queue.length) {
    const [cx, cy] = queue[head++];
    const neighbors = [
      [cx + 1, cy],
      [cx - 1, cy],
      [cx, cy + 1],
      [cx, cy - 1]
    ];

    for (const [nx, ny] of neighbors) {
      if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
        const nIdx = getIdx(nx, ny);
        if (!visited[nIdx] && isDark(nx, ny)) {
          visited[nIdx] = 1;
          queue.push([nx, ny]);
        }
      }
    }
  }

  // Now set alpha = 0 for all visited pixels
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = getIdx(x, y);
      if (visited[idx]) {
        const p = idx * channels;
        data[p + 3] = 0; // Alpha 0
      }
    }
  }

  // Soft feathering on edge pixels adjacent to alpha=0
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = getIdx(x, y);
      if (!visited[idx]) {
        const p = idx * channels;
        // Check if any neighbor was visited
        const n1 = visited[getIdx(x + 1, y)];
        const n2 = visited[getIdx(x - 1, y)];
        const n3 = visited[getIdx(x, y + 1)];
        const n4 = visited[getIdx(x, y - 1)];
        const count = n1 + n2 + n3 + n4;
        if (count > 0 && Math.max(data[p], data[p+1], data[p+2]) < threshold + 25) {
          data[p + 3] = Math.round(255 * (1 - (count * 0.2)));
        }
      }
    }
  }

  await sharp(data, { raw: { width, height, channels } })
    .png()
    .toFile(outputPath);

  console.log(`Saved ${outputPath} (${width}x${height})`);
}

async function run() {
  console.log('Processing assets...');
  const brainDir = 'C:/Users/HP/.gemini/antigravity/brain/9ff3a886-3357-4057-8a9d-4aec21dbba87';
  
  if (!fs.existsSync('public/images')) {
    fs.mkdirSync('public/images', { recursive: true });
  }

  await processImage(`${brainDir}/hero_mascot_1794751025709.jpg`, 'public/images/hero-mascot.png', 45);
  await processImage(`${brainDir}/hero_lemon_1794751043685.jpg`, 'public/images/hero-lemon.png', 40);
  await processImage(`${brainDir}/hero_pouch_1794751007801.jpg`, 'public/images/hero-pouch.png', 32);
  
  // Also copy or process bucks sauce hero
  await sharp(`${brainDir}/bucks_sauce_hero_1794751065672.jpg`)
    .png()
    .toFile('public/images/bucks-sauce-hero.png');

  console.log('All assets processed successfully!');
}

run().catch(console.error);
