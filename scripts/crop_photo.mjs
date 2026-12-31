// Crops the full-body cutout to a half-body header photo: src/assets/photo.webp
import sharp from 'sharp';

const source = 'assets/source/Confident Man in Charcoal Overcoat.png';
const box = { left: 250, top: 10, width: 530, height: 710 };

const { data, info } = await sharp(source).extract(box).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const raw = { width: info.width, height: info.height, channels: 1 };
// Pull the edge in by about one pixel to remove the coloured fringe.
const alpha = Buffer.alloc(info.width * info.height);
for (let i = 0; i < alpha.length; i++) alpha[i] = data[i * 4 + 3];
const soft = await sharp(alpha, { raw }).blur(0.9).linear(2.2, -210).toColourspace('b-w').raw().toBuffer();
for (let i = 0; i < alpha.length; i++) data[i * 4 + 3] = Math.min(alpha[i], soft[i]);

await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
  .flop() // mirror, so the pose turns toward the text
  .webp({ quality: 92, alphaQuality: 100 })
  .toFile('src/assets/photo.webp');
console.log('src/assets/photo.webp written');
