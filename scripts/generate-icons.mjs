import sharp from 'sharp';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');
const iconsDir = join(projectRoot, 'public/icons');
const svgPath = join(iconsDir, 'icon.svg');

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

async function generateIcons() {
  console.log('\n🎨 Generating PWA icons from SVG...\n');

  // Ensure icons directory exists
  mkdirSync(iconsDir, { recursive: true });

  // Read the SVG template
  const svgBuffer = readFileSync(svgPath);

  // Generate all sizes in parallel
  const results = await Promise.allSettled(
    sizes.map(async (size) => {
      const outputPath = join(iconsDir, `icon-${size}x${size}.png`);
      await sharp(svgBuffer)
        .resize(size, size, {
          fit: 'contain',
          background: { r: 226, g: 55, b: 68, alpha: 1 }, // #E23744
        })
        .png()
        .toFile(outputPath);
      return { size, path: outputPath };
    })
  );

  // Report results
  let success = 0;
  let failed = 0;

  for (const result of results) {
    if (result.status === 'fulfilled') {
      console.log(`  ✅ ${result.value.size}x${result.value.size} → ${result.value.path}`);
      success++;
    } else {
      console.error(`  ❌ ${result.reason}`);
      failed++;
    }
  }

  console.log(`\n✅ Generated ${success}/${sizes.length} icons${failed > 0 ? ` (${failed} failed)` : ''}\n`);
}

generateIcons().catch((err) => {
  console.error('Failed to generate icons:', err);
  process.exit(1);
});
