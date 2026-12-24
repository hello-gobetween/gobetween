import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const profileSvg = await readFile(path.join(root, 'public/images/Go_Between_Profile.svg'));

await mkdir(path.join(root, 'public/images'), { recursive: true });

await sharp(profileSvg).resize(32, 32).png().toFile(path.join(root, 'public/favicon-32.png'));
await sharp(profileSvg).resize(180, 180).png().toFile(path.join(root, 'public/apple-touch-icon.png'));

const badge = await sharp(profileSvg).resize(250, 250).png().toBuffer();
const overlay = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#FAF6ED"/>
  <rect x="0" y="0" width="18" height="630" fill="#431D56"/>
  <text x="390" y="230" font-family="DejaVu Sans, sans-serif" font-size="28" font-weight="700" fill="#431D56">REGIONAL NSW · PLAIN-ENGLISH WEB PARTNER</text>
  <text x="390" y="310" font-family="DejaVu Sans, sans-serif" font-size="54" font-weight="700" fill="#2A1934">Go Between</text>
  <text x="390" y="370" font-family="DejaVu Sans, sans-serif" font-size="28" fill="#4B3D54">AI is changing how businesses operate.</text>
  <text x="390" y="420" font-family="DejaVu Sans, sans-serif" font-size="24" fill="#431D56">gobetween.au</text>
</svg>
`);

await sharp(overlay)
  .composite([{ input: badge, left: 90, top: 190 }])
  .png()
  .toFile(path.join(root, 'public/images/og-default.png'));

console.log('Wrote favicon, apple touch icon, and Open Graph image.');
