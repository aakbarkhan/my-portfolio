import sharp from 'sharp';

// Create a simple icon (you can replace with your logo)
const svg = `
<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="#2563eb"/>
  <text x="50%" y="50%" font-size="200" fill="white" text-anchor="middle" dominant-baseline="middle" font-family="Arial, sans-serif" font-weight="bold">&lt;/&gt;</text>
</svg>
`;

sharp(Buffer.from(svg))
  .resize(192, 192)
  .toFile('public/pwa-192x192.png');

sharp(Buffer.from(svg))
  .resize(512, 512)
  .toFile('public/pwa-512x512.png');

sharp(Buffer.from(svg))
  .resize(180, 180)
  .toFile('public/apple-touch-icon.png');

console.log('✅ PWA icons generated!');
