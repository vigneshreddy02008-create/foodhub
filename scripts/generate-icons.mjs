import sharp from 'sharp';
import { readFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');
const iconsDir = join(projectRoot, 'public/icons');
const svgPath = join(iconsDir, 'icon.svg');

const sizes = [
  { size: 72, name: 'icon-72x72' },
  { size: 96, name: 'icon-96x96' },
  { size: 128, name: 'icon-128x128' },
  { size: 144, name: 'icon-144x144' },
  { size: 152, name: 'icon-152x152' },
  { size: 192, name: 'icon-192x192' },
  { size: 384, name: 'icon-384x384' },
  { size: 512, name: 'icon-512x512' },
  { size: 180, name: 'apple-touch-icon-180x180' },
  { size: 167, name: 'apple-touch-icon-167x167' },
  { size: 32, name: 'favicon-32x32' },
  { size: 16, name: 'favicon-16x16' },
];

// Correct portrait/landscape dimensions for each iOS device
const splashSizes = [
  // iPad Pro 12.9" (2048x2732)
  { width: 2048, height: 2732, name: 'apple-splash-2048x2732' },
  { width: 2732, height: 2048, name: 'apple-splash-2732x2048' },
  // iPad Pro 11" (1668x2388)
  { width: 1668, height: 2388, name: 'apple-splash-1668x2388' },
  { width: 2388, height: 1668, name: 'apple-splash-2388x1668' },
  // iPhone 15 Pro Max (1290x2796)
  { width: 1290, height: 2796, name: 'apple-splash-1290x2796' },
  { width: 2796, height: 1290, name: 'apple-splash-2796x1290' },
  // iPhone 15 Pro (1179x2556)
  { width: 1179, height: 2556, name: 'apple-splash-1179x2556' },
  { width: 2556, height: 1179, name: 'apple-splash-2556x1179' },
  // iPhone 14 Pro Max (1284x2778)
  { width: 1284, height: 2778, name: 'apple-splash-1284x2778' },
  { width: 2778, height: 1284, name: 'apple-splash-2778x1284' },
  // iPhone 14 (1170x2532)
  { width: 1170, height: 2532, name: 'apple-splash-1170x2532' },
  { width: 2532, height: 1170, name: 'apple-splash-2532x1170' },
  // iPhone SE / 8 (750x1334)
  { width: 750, height: 1334, name: 'apple-splash-750x1334' },
  { width: 1334, height: 750, name: 'apple-splash-1334x750' },
];

async function generateIcons() {
  console.log('\n🎨 Generating PWA icons from SVG...\n');

  mkdirSync(iconsDir, { recursive: true });
  const svgBuffer = readFileSync(svgPath);

  // Generate standard app icons
  console.log('📱 App Icons:');
  const iconResults = await Promise.allSettled(
    sizes.map(async ({ size, name }) => {
      const outputPath = join(iconsDir, `${name}.png`);
      await sharp(svgBuffer)
        .resize(size, size, {
          fit: 'contain',
          background: { r: 226, g: 55, b: 68, alpha: 1 },
        })
        .png()
        .toFile(outputPath);
      return { size, path: outputPath };
    })
  );

  let success = 0;
  let failed = 0;
  for (const result of iconResults) {
    if (result.status === 'fulfilled') {
      console.log(`  ✅ ${result.value.size}x${result.value.size} → ${result.value.path}`);
      success++;
    } else {
      console.error(`  ❌ ${result.reason}`);
      failed++;
    }
  }
  console.log(`\n📱 App Icons: ${success}/${sizes.length} generated${failed > 0 ? ` (${failed} failed)` : ''}`);

  // Generate iOS splash screens with correct device-specific aspect ratios
  console.log('\n🌅 iOS Splash Screens:');
  let splashSuccess = 0;
  let splashFailed = 0;

  // Background color matching manifest background_color
  const bgColor = { r: 250, g: 250, b: 250, alpha: 1 };

  const splashResults = await Promise.allSettled(
    splashSizes.map(async ({ width, height, name }) => {
      const outputPath = join(iconsDir, `${name}.png`);
      const iconSize = Math.round(Math.min(width, height) * 0.28);
      const iconBuffer = await sharp(svgBuffer)
        .resize(iconSize, iconSize, {
          fit: 'contain',
          background: { r: 226, g: 55, b: 68, alpha: 1 },
        })
        .png()
        .toBuffer();

      await sharp({
        create: { width, height, channels: 4, background: bgColor },
      })
        .composite([{
          input: iconBuffer,
          top: Math.round((height - iconSize) / 2),
          left: Math.round((width - iconSize) / 2),
        }])
        .png()
        .toFile(outputPath);

      return { width, height, path: outputPath };
    })
  );

  for (const result of splashResults) {
    if (result.status === 'fulfilled') {
      console.log(`  ✅ ${result.value.width}x${result.value.height} → ${result.value.path}`);
      splashSuccess++;
    } else {
      console.error(`  ❌ ${result.reason}`);
      splashFailed++;
    }
  }
  console.log(`\n🌅 iOS Splash Screens: ${splashSuccess}/${splashSizes.length} generated${splashFailed > 0 ? ` (${splashFailed} failed)` : ''}`);

  console.log('\n✅ All done!\n');
}

generateIcons().catch((err) => {
  console.error('Failed to generate icons:', err);
  process.exit(1);
});
