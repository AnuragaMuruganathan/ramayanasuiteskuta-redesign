// Converts the curated originals in assets-original/ into compressed WebP files in public/img/.
// Each photo gets a large file (<name>.webp) and a small file (<name>-sm.webp) for phones and cards.
// Run: node scripts/optimize-images.mjs
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const SRC = 'assets-original';
const OUT = 'public/img';

// name: [source file, max width of the large file]
const H = 2000; // full-bleed heroes
const C = 1400; // content photos
const M = {
  // Home and resort
  'resort-entrance': ['Drop-Off-03.jpg', H],
  'pool-garden': ['31-PHKL3144.jpg', H],
  'lumbung-suite': ['Hotspot-Lumbung-2-2.jpg', H],
  'lounge-garden': ['47-PHKL3564.jpg', H],
  'pool-deck': ['5-edit-scaled.jpg', H],
  'pool-aerial': ['00-DJI_20250925085316_0069_D.jpg', 1224],
  'pool-loungers': ['32-PHKL3159-scaled.jpg', C],
  'pool-curve': ['34-PHKL3235-scaled.jpg', H],
  'fire-dance': ['DSC02863-1-scaled.jpg', H],
  'gamelan': ['DSC09983-scaled.jpg', H],
  'bath-painting': ['005.jpg', C],
  'balcony-tea': ['006.jpg', C],
  'robe-window': ['001-1.jpg', C],
  'bartender': ['001.jpg', C],
  'suite-bedroom': ['002.jpg', C],
  'singing-bowl': ['DSC_7350-scaled.jpg', C],
  'family-garden': ['DSC05223.jpg', C],
  'couple-garden': ['DSC02714.jpg', C],
  'family-bed': ['DSC03258-undera-2mb.jpg', C],
  'lumbung-night': ['7-3-scaled.jpg', C],
  'feast-platter': ['DSC_2492-scaled.jpg', C],
  'buffet-fruit': ['DSC03641-scaled.jpg', C],

  // Rooms
  'grand-deluxe-1': ['71-PHKL3983-scaled.jpg', H],
  'grand-deluxe-2': ['68-PHKL3947.jpg', C],
  'grand-deluxe-3': ['69-PHKL3955-scaled.jpg', C],
  'family-room-1': ['DSC09301-scaled.jpg', H],
  'family-room-2': ['DSC09348.jpg', C],
  'family-room-3': ['DSC09314.jpg', C],
  'family-deluxe-1': ['DSC09436-scaled.jpg', H],
  'family-deluxe-2': ['DSC09482.jpg', C],
  'family-deluxe-3': ['DSC09515.jpg', C],
  'premier-suite-1': ['72-PHKL3990-scaled.jpg', H],
  'premier-suite-2': ['74-PHKL4023-scaled.jpg', C],
  'premier-suite-3': ['75-PHKL4032-revised-2.jpg', C],
  'resort-suite-1': ['40-PHKL3384-scaled.jpg', H],
  'resort-suite-2': ['14-PHKL5069.jpg', C],
  'resort-suite-3': ['39-PHKL3361.jpg', C],
  'family-premier-1': ['81-PHKL4147-scaled.jpg', H],
  'family-premier-2': ['65-PHKL3853.jpg', C],
  'family-premier-3': ['04-PHKL4914.jpg', C],
  'honeymoon-suite-1': ['05-PHKL4922-scaled.jpg', H],
  'honeymoon-suite-2': ['46-PHKL3557-revised.jpg', C],
  'honeymoon-suite-3': ['06-PHKL4936.jpg', C],
  'honeymoon-suite-4': ['57-PHKL3754.jpg', C],
  'prestige-suite-1': ['DSC_7610-edit-1-scaled.jpg', H],
  'prestige-suite-2': ['13-PHKL5056.jpg', C],
  'prestige-suite-3': ['21-PHKL2867.jpg', C],
  'prestige-suite-4': ['20-PHKL2865.jpg', C],
  'prestige-suite-5': ['22-PHKL2889.jpg', C],
  'prestige-suite-6': ['10-PHKL5015.jpg', C],
  'royal-family-1': ['DSC09872-1-scaled.jpg', H],
  'royal-family-2': ['DSC09829-1.jpg', C],
  'royal-family-3': ['DSC09938-1.jpg', C],
  'two-bedroom-1': ['83-PHKL4177-scaled.jpg', H],
  'two-bedroom-2': ['84-PHKL4195.jpg', C],
  'two-bedroom-3': ['89-PHKL4282.jpg', C],
  'two-bedroom-4': ['87-PHKL4256.jpg', C],
  'two-bedroom-5': ['15-PHKL5101-dooropen.jpg', C],
  'two-bedroom-6': ['16-PHKL5116.jpg', C],
  'presidential-1': ['58-PHKL3773-scaled.jpg', H],
  'presidential-2': ['56-PHKL3743.jpg', C],
  'presidential-3': ['59-PHKL3779.jpg', C],
  'presidential-4': ['55-PHKL3741.jpg', C],

  // Dining
  'gabah-1': ['DSC00876-scaled.jpg', H],
  'gabah-2': ['DSC04370.jpg', C],
  'gabah-3': ['DSC00487.jpg', C],
  'gabah-4': ['DSC03252-1-scaled.jpg', C],
  'gabah-5': ['DSC03312-scaled.jpg', C],
  'aldente-1': ['DSC02778.jpg', H],
  'aldente-2': ['DSC07809.jpg-1.jpeg', C],
  'aldente-3': ['DSC09023-scaled.jpg', C],
  'aldente-4': ['DSC08328-scaled.jpg', C],
  'kinthai-1': ['Dining-Area-Kin-Thai-Restaurant-2.jpg', H],
  'kinthai-2': ['Entrance-Kin-Thai-Restaurant.jpg', C],
  'kinthai-3': ['DSC00110-scaled.jpg', C],
  'kinthai-4': ['Facade-Kin-Thai-Restaurant-scaled.jpg', C],
  'poolbar-1': ['DSC00528-2-scaled.jpg', H],
  'poolbar-2': ['DSC07991-1.jpg', C],
  'poolbar-3': ['DSC02987-1.jpg', C],
  'poolbar-4': ['DSC07854-1-scaled.jpg', C],

  // Meetings
  'meeting-classroom': ['DSC00429-scaled.jpg', H],
  'meeting-boardroom': ['DSC00375-scaled.jpg', C],
  'meeting-stage': ['DSC00455-scaled.jpg', C],
  'ballroom-1': ['DSC_1501.jpg', C],
  'ballroom-2': ['DSC_1508.jpg', C],
  'ballroom-4': ['DSC_1662-scaled.jpg', C],

  // Experiences
  'dance-lesson': ['Balinese-Dance-Resort-Activities-Ramayana-Suites-Resort-5-scaled.jpg', H],
  'dance-lesson-2': ['Balinese-Dance-Resort-Activities-Ramayana-Suites-Resort-1.jpg', C],
  'weaving': ['Coconut-Leave-Weaving-Resort-Activities-Ramayana-Suites-Resort-4-scaled.jpg', C],
  'costume': ['Balinese-Costume-Photoshoot-Resort-Activities-Ramayana-Suites-Resort-1-scaled.jpg', C],
  'canang': ['Making-Canang-Resort-Activities-Ramayana-Suites-Resort-1-scaled.jpg', C],
  'sate-lilit': ['Making-Sate-Lilit-Resort-Activities-Ramayana-Suites-Resort-1-scaled.jpg', C],
  'jamu': ['Making-Jamu-Resort-Activities-Ramayana-Suites-Resort-1-scaled.jpg', C],
  'offering': ['DSC05352-scaled.jpg', C],
  'couple-pavilion': ['DSC06575-scaled.jpg', C],
  'spa-tea': ['DSC03081-1.jpg', C],
  'spa-reception': ['DSC07583.jpg', C],
  'spa-massage': ['DSC03251-1-scaled.jpg', H],
  'spa-room': ['DSC07593-scaled.jpg', C],
  'spa-suite': ['18-PHKL2841.jpg', H],
  'spa-bath': ['19-PHKL2852.jpg', C],
  'cooking-spread': ['DSC_2122.jpg', C],
  'cooking-chefs': ['DSC_2224-scaled.jpg', H],
  'cooking-class': ['DSC_2321-scaled.jpg', C],

  // Facilities
  'suite-lounge-1': ['42-PHKL3427.jpg', H],
  'suite-lounge-2': ['48-PHKL3578-scaled.jpg', C],
  'suite-lounge-3': ['6-scaled.jpg', C],
  'business-1': ['78-PHKL4109.jpg', C],
  'business-2': ['79-PHKL4122.jpg', C],
  'business-3': ['BC-2-scaled.jpg', C],
  'gym-1': ['80-PHKL4134-scaled.jpg', C],
  'gym-2': ['3-1.jpg', C],
  'gym-3': ['2-2.jpg', C],
  'kids-1': ['1-1.jpeg', C],
  'kids-2': ['2.jpeg', C],
  'kids-3': ['2-scaled.jpg', C],
  'laundry-1': ['DSC09151.jpg', C],
  'laundry-2': ['DSC09160.jpg', C],
  'laundry-3': ['Hotspot-Laundry-4-scaled.jpg', C],

  // Offers (originals are small on the source site)
  'offer-festive': ['Santa-1-copy.jpg-3.jpeg', C],
  'offer-experience': ['DSC05223.jpg', C],
  'offer-early-year': ['Thumbnail-Web.jpg', 648],
  'offer-ferry': ['Untitled-design-7.jpg', 648],
  'offer-waterbom': ['Untitled-design-8.jpg', 648],
  'offer-safari': ['Bali-Safari.jpg', 512],
  'offer-pepito': ['DSC03258-undera-2mb.jpg', C],
  'offer-bca': ['84-PHKL4195.jpg', C],
  'offer-atlas': ['Atlas_Beach_Club_Bali_Canggu.webp', 950],
  'offer-kuta-stay': ['DSC02714.jpg', C],
};

// Only small cards (room rail, offer cards) use the 760px file; everything else is cropped
// into tall cells and needs the large file, so no small copy is made for it.
const ROOM_COVERS = ['grand-deluxe-1', 'family-room-1', 'family-deluxe-1', 'premier-suite-1', 'resort-suite-1', 'family-premier-1', 'honeymoon-suite-1', 'prestige-suite-1', 'royal-family-1', 'two-bedroom-1', 'presidential-1'];
// Single-cell gallery tiles (positions 2, 4, 6, 8 of each category in src/data/site.ts GALLERY).
const GALLERY_SINGLES = ['pool-garden', 'lounge-garden', 'pool-curve', 'suite-lounge-1', 'honeymoon-suite-2', 'aldente-1', 'poolbar-1', 'feast-platter', 'gabah-4', 'gamelan', 'canang', 'costume', 'couple-pavilion', 'spa-massage', 'spa-room', 'balcony-tea', 'spa-tea'];
const isThumb = (n) => n.startsWith('offer-') || ROOM_COVERS.includes(n) || GALLERY_SINGLES.includes(n);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
let before = 0, after = 0;
const sizes = {};
for (const [name, [file, max]] of Object.entries(M)) {
  const src = path.join(SRC, file);
  if (!fs.existsSync(src)) { console.error('missing', file); continue; }
  before += fs.statSync(src).size;
  const img = sharp(src).rotate();
  const meta = await img.metadata();
  const w = Math.min(max, meta.width);
  const big = path.join(OUT, `${name}.webp`);
  const sm = path.join(OUT, `${name}-sm.webp`);
  const info = await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 70, effort: 5 }).toFile(big);
  after += info.size;
  const makeSm = w > 760 && isThumb(name);
  if (makeSm) {
    const s2 = await sharp(src).rotate().resize({ width: 760 }).webp({ quality: 68, effort: 5 }).toFile(sm);
    after += s2.size;
  }
  sizes[name] = { w: info.width, h: info.height, sm: makeSm };
}
// Logos and favicon
await sharp(path.join(SRC, 'LOGO-MAIN.png')).resize({ width: 480 }).png({ compressionLevel: 9, palette: true }).toFile('public/logo.png');
await sharp(path.join(SRC, 'Logo-White-1.png')).resize({ width: 480 }).png({ compressionLevel: 9, palette: true }).toFile('public/logo-white.png');
await sharp(path.join(SRC, 'LOGOGRAM-MAIN.png')).resize({ width: 256 }).png({ compressionLevel: 9, palette: true }).toFile('src/app/icon.png');
await sharp(path.join(SRC, 'LOGOGRAM-MAIN.png')).resize({ width: 180 }).flatten({ background: '#1b355e' }).png().toFile('src/app/apple-icon.png');
await sharp(path.join(SRC, 'Ramayana-Suites-Resort-Pattern-1.png')).png({ compressionLevel: 9, palette: true }).toFile('public/pattern-lattice.png');
await sharp(path.join(SRC, 'Ramayana-Suites-Resort-Pattern-2.png')).png({ compressionLevel: 9, palette: true }).toFile('public/pattern-arches.png');

fs.writeFileSync('src/data/image-sizes.json', JSON.stringify(sizes, null, 1));
console.log(`photos: ${Object.keys(sizes).length}  originals ${(before / 1e6).toFixed(1)} MB -> webp ${(after / 1e6).toFixed(1)} MB`);
