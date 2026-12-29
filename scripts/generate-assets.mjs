/**
 * Builds the True4K brand files (run with: npm run assets).
 * Mark: a dark F with a gold play triangle on a coral rounded tile.
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const C = { ink: '#11223f', panel: '#1c3359', panel2: '#223d6b', navy: '#16305c', red: '#e03131', redSoft: '#ff9a9a', text: '#f2f5fa', muted: '#b8c4da' };
const FONT = 'DM Sans, Segoe UI, Arial, sans-serif';

const markInner = () => `
  <rect width="64" height="64" rx="10" fill="${C.navy}"/>
  <path d="M22 15l24 14-24 14z" fill="#ffffff"/>
  <rect x="14" y="48" width="36" height="6" rx="3" fill="${C.red}"/>`;

const markSvg = (size = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">${markInner()}</svg>`;

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="64" viewBox="0 0 200 64">
  <g>${markInner()}</g>
  <text x="76" y="43" font-family="${FONT}" font-size="30" font-weight="700" fill="${C.navy}">True</text>
  <rect x="146" y="16" width="46" height="34" rx="6" fill="${C.red}"/>
  <text x="169" y="41" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="800" fill="#ffffff">4K</text>
</svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const esc = (t) => t.replace(/&/g, '&amp;');


/** Flat cover: title on navy with a red bar and a play triangle. */
function coverSvg(w, h, kicker, lines) {
  const tspans = lines.map((l, i) => `<tspan x="70" dy="${i === 0 ? 0 : 66}">${esc(l)}</tspan>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${C.ink}"/>
  <rect x="${w - 330}" y="${h / 2 - 150}" width="260" height="300" rx="14" fill="${C.panel2}"/>
  <path d="M${w - 250} ${h / 2 - 60}l110 60-110 60z" fill="#ffffff"/>
  <rect x="${w - 290}" y="${h / 2 + 100}" width="180" height="14" rx="7" fill="${C.red}"/>
  <rect x="70" y="${h / 2 - 150}" width="64" height="8" rx="4" fill="${C.red}"/>
  <text x="70" y="${h / 2 - 100}" font-family="${FONT}" font-size="26" font-weight="600" fill="${C.redSoft}" letter-spacing="2">${esc(kicker)}</text>
  <text x="70" y="${h / 2 - 20}" font-family="${FONT}" font-size="58" font-weight="700" fill="${C.text}">${tspans}</text>
  <text x="70" y="${h - 60}" font-family="${FONT}" font-size="28" font-weight="600" fill="${C.muted}">True4K</text>
</svg>`;
}

/** Simple figure: labelled rows. */
function figureSvg(title, rows) {
  const w = 1200, h = 140 + rows.length * 92;
  const items = rows.map((r, i) => {
    const y = 120 + i * 92;
    return `<rect x="60" y="${y}" width="1080" height="72" rx="10" fill="${C.panel}"/>
    <rect x="60" y="${y}" width="12" height="72" rx="6" fill="${C.red}"/>
    <text x="96" y="${y + 33}" font-family="${FONT}" font-size="25" font-weight="600" fill="${C.text}">${esc(r[0])}</text>
    <text x="96" y="${y + 58}" font-family="${FONT}" font-size="20" fill="${C.muted}">${esc(r[1])}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" rx="16" fill="${C.ink}"/>
  <text x="60" y="70" font-family="${FONT}" font-size="32" font-weight="700" fill="${C.redSoft}">${esc(title)}</text>
  ${items}
</svg>`;
}

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();

async function main() {
  await mkdir(out('public/brand'), { recursive: true });
  await mkdir(out('public/og'), { recursive: true });
  await mkdir(out('public/images/blog'), { recursive: true });

  await writeFile(out('public/brand/true4k-mark.svg'), markSvg());
  await writeFile(out('public/brand/true4k-logo.svg'), logoSvg);
  await writeFile(out('src/app/icon.svg'), markSvg());
  await writeFile(out('src/app/apple-icon.png'), await png(markSvg(), 180));
  await writeFile(out('public/brand/true4k-icon-192.png'), await png(markSvg(), 192));
  await writeFile(out('public/brand/true4k-icon-512.png'), await png(markSvg(), 512));
  await writeFile(out('src/app/favicon.ico'), pngToIco([{ size: 32, buf: await png(markSvg(), 32) }, { size: 48, buf: await png(markSvg(), 48) }]));

  const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="${C.ink}"/>
    <rect x="820" y="130" width="290" height="370" rx="18" fill="${C.panel2}"/>
    <path d="M910 260l110 62-110 62z" fill="#ffffff"/><rect x="860" y="430" width="210" height="14" rx="7" fill="${C.red}"/>
    <g transform="translate(80 90) scale(1.6)">${markInner()}</g>
    <text x="80" y="300" font-family="${FONT}" font-size="86" font-weight="700" fill="${C.text}">True4K</text>
    <text x="80" y="372" font-family="${FONT}" font-size="40" font-weight="600" fill="${C.redSoft}">IPTV in 4K, with a free trial</text>
    <text x="80" y="440" font-family="${FONT}" font-size="30" fill="${C.muted}">50,000+ channels · 200,000+ VOD · 4K · 24/7 help</text>
    <rect x="80" y="490" width="200" height="52" rx="10" fill="${C.red}"/>
    <text x="180" y="525" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" fill="#ffffff">true4k.site</text>
  </svg>`;
  await sharp(Buffer.from(og)).png().toFile(out('public/og/true4k-share.png'));

  const webp = (svg, file) => sharp(Buffer.from(svg)).webp({ quality: 92 }).toFile(out('public/images/blog', file));
  await webp(coverSvg(1200, 800, '4K GUIDE', ['Watch IPTV in 4K', 'without freezing']), 'tk-cover-4k.webp');
  await webp(coverSvg(1200, 800, 'BUYING GUIDE', ['Ten tests for your', 'IPTV free trial']), 'tk-cover-trial.webp');
  await webp(figureSvg('The five links to a sharp picture', [
    ['1. Your line', 'About 10 Mbps per Full HD stream, 25 Mbps or more per 4K stream'],
    ['2. Router to device', 'A network cable beats Wi-Fi; on Wi-Fi use the 5 GHz band'],
    ['3. The player device', 'A 4K-capable stick, box, Apple TV or Smart TV, with free storage'],
    ['4. The TV and HDMI', 'A 4K port, a high-speed cable, motion smoothing off for sport'],
    ['5. Screens in use', 'Only as many streams at once as your plan allows'],
  ]), 'tk-fig-bandwidth.webp');
  await webp(figureSvg('If the picture is soft or stutters', [
    ['Step 1', 'Check that no other device is streaming on your login'],
    ['Step 2', 'Restart the app, the device, then the router (wait a full minute)'],
    ['Step 3', 'Plug in a cable, or move closer to the router'],
    ['Step 4', 'Switch to Full HD and see whether it clears'],
  ]), 'tk-fig-fixroute.webp');
  await webp(figureSvg('Ten tests for a free trial', [
    ['Set-up and channels', 'Install time, first sign-in, every must-have channel'],
    ['Picture and evening hours', 'Quality at normal hours, then 7 to 10 pm, then a live event'],
    ['Guide, library, devices', 'EPG accuracy, five titles you really watch, screen limit'],
    ['Support and paperwork', 'A real question to the team, terms, refund policy'],
  ]), 'tk-fig-trial.webp');
  await webp(figureSvg('Score each test', [
    ['Good', 'Carry on: this part of the service is fine'],
    ['Acceptable', 'Fine if the rest is strong, ask the team about it'],
    ['Poor', 'Missing channels or evening freezes: walk away'],
  ]), 'tk-fig-score.webp');
  console.log('assets done');
}
main();
