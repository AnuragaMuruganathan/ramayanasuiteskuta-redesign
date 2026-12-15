import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
const [dir, out] = process.argv.slice(2);
const files = fs.readdirSync(dir).filter(f => /\.(jpe?g|png|webp)$/i.test(f) && !/Logo|LOGO|Pattern|Visa|Master/i.test(f));
const W = 300, H = 200, C = 5, R = 4;
fs.mkdirSync(out, { recursive: true });
for (let s = 0; s * C * R < files.length; s++) {
  const chunk = files.slice(s * C * R, (s + 1) * C * R);
  const comps = [];
  for (let i = 0; i < chunk.length; i++) {
    const f = chunk[i];
    const meta = await sharp(path.join(dir, f)).metadata();
    const buf = await sharp(path.join(dir, f)).resize(W, H, { fit: 'cover' }).toBuffer();
    const x = (i % C) * W, y = Math.floor(i / C) * (H + 24);
    comps.push({ input: buf, left: x, top: y });
    const label = `${f.slice(0, 38)} ${meta.width}x${meta.height}`.replace(/&/g, '&amp;');
    comps.push({ input: Buffer.from(`<svg width="${W}" height="24"><rect width="100%" height="100%" fill="#000"/><text x="4" y="16" font-size="12" fill="#fff" font-family="Arial">${label}</text></svg>`), left: x, top: y + H });
  }
  await sharp({ create: { width: W * C, height: (H + 24) * R, channels: 3, background: '#222' } }).composite(comps).jpeg({ quality: 70 }).toFile(path.join(out, `sheet-${s}.jpg`));
}
console.log(files.length, 'images');
