import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { Resvg } from '@resvg/resvg-js';

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <rect width="1200" height="630" fill="#F4F9FC" />
  <rect x="0" y="0" width="1200" height="14" fill="#2D6A8A" />
  <path d="M-40 430C240 245 640 165 1240 140" stroke="#E89B45" stroke-width="10" stroke-linecap="round" opacity="0.9" />
  <path d="M-40 468C260 295 660 218 1240 198" stroke="#4438A9" stroke-width="6" stroke-linecap="round" opacity="0.85" />

  <!-- Brand tooth emblem -->
  <g transform="translate(86, 128)">
    <rect width="112" height="112" rx="24" fill="#FFFFFF" stroke="#D8E6F0" stroke-width="2" />
    <path d="M39 27c-7.5 0-12.5 5.8-12.5 13.4 0 9.4 4.5 15 7.1 25.8 1.2 5.2 3 9.9 6.2 9.9 3.6 0 4.3-7.6 7.7-12.9 1.5-2.3 3.4-3.7 6.3-3.7 2.8 0 4.8 1.4 6.3 3.7 3.4 5.3 4.1 12.9 7.7 12.9 3.2 0 5-4.7 6.2-9.9 2.6-10.8 7.1-16.4 7.1-25.8 0-7.6-5-13.4-12.5-13.4-4.9 0-8.3 2.6-11.6 2.6s-6.7-2.6-11.6-2.6Z" fill="#589BBF" stroke="#1F2F5C" stroke-width="3" stroke-linejoin="round" />
    <path d="M16 64C30 48 56 36 96 33" stroke="#E89B45" stroke-width="5" stroke-linecap="round" />
    <path d="M20 73C35 58 58 47 93 44" stroke="#4438A9" stroke-width="3.5" stroke-linecap="round" />
  </g>

  <text x="86" y="305" fill="#1F2F5C" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="700">Future Rays Diagnostics</text>
  <text x="86" y="368" fill="#1F2F5C" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="700">and Dentistry</text>
  <text x="86" y="428" fill="#3B4C73" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="500">Dental Care · OPG &amp; 3D CBCT Scans · Dentist Referrals</text>

  <rect x="86" y="482" width="520" height="62" rx="14" fill="#1F2F5C" />
  <text x="114" y="522" fill="#FFFFFF" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="600">Gole Market, New Delhi 110001 · +91 70613 43758</text>
</svg>`;

const resvg = new Resvg(ogSvg, {
  fitTo: { mode: 'width', value: 1200 },
});
const pngData = resvg.render();
const pngBuffer = pngData.asPng();

writeFileSync(resolve('public/images/og-preview.png'), pngBuffer);
console.log('Generated public/images/og-preview.png (' + pngBuffer.length + ' bytes)');
