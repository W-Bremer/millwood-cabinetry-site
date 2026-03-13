import fs from 'fs';
import path from 'path';

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

const images = [
  // Logo and favicon
  { url: 'https://i0.wp.com/millwood-cabinetry.com/wp-content/uploads/2022/06/logo-pack-4-11.png', dest: 'public/images/logo.png' },
  { url: 'https://i0.wp.com/millwood-cabinetry.com/wp-content/uploads/2025/07/cropped-Millwood.png', dest: 'public/images/favicon.png' },
  
  // Hero images
  { url: 'https://i0.wp.com/millwood-cabinetry.com/wp-content/uploads/2025/09/millwoodnew.jpg', dest: 'public/images/hero/hero1.jpg' },
  { url: 'https://i0.wp.com/millwood-cabinetry.com/wp-content/uploads/2025/08/DSC_5083-Edit.jpg.jpeg', dest: 'public/images/hero/hero2.jpg' },
  { url: 'https://i0.wp.com/millwood-cabinetry.com/wp-content/uploads/2025/09/Millwood-cabinets1.jpg', dest: 'public/images/hero/hero3.jpg' },
  { url: 'https://i0.wp.com/millwood-cabinetry.com/wp-content/uploads/2025/09/Millwood-Cabinetry-Hero.jpg', dest: 'public/images/hero/hero4.jpg' },
  
  // Service images
  { url: 'https://i0.wp.com/millwood-cabinetry.com/wp-content/uploads/2025/08/Kitchen-cabinets.jpg', dest: 'public/images/services/kitchen.jpg' },
  { url: 'https://i0.wp.com/millwood-cabinetry.com/wp-content/uploads/2025/08/Bathroom-Vanities.webp', dest: 'public/images/services/bathroom.webp' },
  { url: 'https://i0.wp.com/millwood-cabinetry.com/wp-content/uploads/2025/08/Storage-Solutions.webp', dest: 'public/images/services/storage.webp' },
  
  // Project images
  { url: 'https://i0.wp.com/millwood-cabinetry.com/wp-content/uploads/2025/08/EKP_IMPERIALCABINETS_02162418.jpg.jpeg', dest: 'public/images/projects/project1.jpg' },
  { url: 'https://i0.wp.com/millwood-cabinetry.com/wp-content/uploads/2025/08/2I7A2317-Enhanced-NR.jpg.jpeg', dest: 'public/images/projects/project2.jpg' },
  { url: 'https://i0.wp.com/millwood-cabinetry.com/wp-content/uploads/2025/08/EKP_IMPERIALCABINETS.jpg.jpeg', dest: 'public/images/projects/project3.jpg' },
  { url: 'https://i0.wp.com/millwood-cabinetry.com/wp-content/uploads/2025/08/DSC_5065-Edit-Edit.jpg.jpeg', dest: 'public/images/projects/project4.jpg' },
  { url: 'https://i0.wp.com/millwood-cabinetry.com/wp-content/uploads/2025/08/626A0239-Edit.jpg', dest: 'public/images/projects/project5.jpg' },
  
  // OG Image
  { url: 'https://i0.wp.com/millwood-cabinetry.com/wp-content/uploads/2025/09/Millwood-Cabinetry-Missouri.jpg', dest: 'public/images/og-image.jpg' },
];

async function download(url, dest) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!res.ok) throw new Error(`${res.status} for ${url}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, buf);
    console.log(`✓ ${dest} (${(buf.length / 1024).toFixed(0)}KB)`);
  } catch (e) {
    console.error(`✗ ${dest}: ${e.message}`);
  }
}

console.log('Downloading images...');
await Promise.all(images.map(i => download(i.url, i.dest)));
console.log('Done!');
