// Generates public/og.png (1200×630 social card) and public/apple-touch-icon.png.
// Run with: npm run og   (only needed when you change the card's text)
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const font = (p) => readFileSync(join(root, 'node_modules', p)).toString('base64');
const serif = font('@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2');
const serifIt = font('@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2');

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <style>
    @font-face { font-family: S; src: url(data:font/woff2;base64,${serif}); }
    @font-face { font-family: S; font-style: italic; src: url(data:font/woff2;base64,${serifIt}); }
    .s { font-family: S, Georgia, serif; }
    .m { font-family: Consolas, 'Courier New', monospace; font-size: 20px; letter-spacing: 1.5px; }
  </style>
  <rect width="1200" height="630" fill="#faf8f6"/>
  <rect x="64" y="0" width="2" height="630" fill="#d7192b"/>
  <text x="112" y="92" class="m" fill="#6d6764">AI/ML ENGINEER — AGENTIC AI — GENAI &amp; LLM SYSTEMS</text>
  <text x="104" y="290" class="s" font-size="180" fill="#161515" letter-spacing="-5">Yashi</text>
  <text x="240" y="450" class="s" font-size="180" font-style="italic" fill="#161515" letter-spacing="-5">Mishra</text>
  <rect x="820" y="420" width="30" height="30" fill="#d7192b"/>
  <text x="112" y="560" class="s" font-size="48" font-style="italic" fill="#a50f1f">AI that shows its work.</text>
  <text x="1136" y="560" class="m" fill="#6d6764" text-anchor="end">yashi-29.github.io</text>
</svg>`;

const icon = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <style>@font-face { font-family: S; src: url(data:font/woff2;base64,${serif}); }</style>
  <rect width="180" height="180" fill="#d7192b"/>
  <text x="24" y="138" font-family="S, Georgia, serif" font-size="128" fill="#fff">Y</text>
  <rect x="114" y="108" width="28" height="28" fill="#fff"/>
</svg>`;

await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(join(root, 'public/og.png'));
await sharp(Buffer.from(icon)).png({ compressionLevel: 9 }).toFile(join(root, 'public/apple-touch-icon.png'));
console.log('wrote public/og.png and public/apple-touch-icon.png');
