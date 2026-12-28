#!/usr/bin/env node
/**
 * Generates crisp 1024x1024 RGBA PNG icons for Expo (icon.png, adaptive-icon.png, splash-icon.png)
 * using pure Node.js (zlib + PNG chunks) with zero external dependencies.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';

const __dirname = dirname(fileURLToPath(import.meta.url));
const assetsDir = join(__dirname, '..', 'assets');
mkdirSync(assetsDir, { recursive: true });

// CRC32 table for PNG chunks
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 0; // filter type None
    rgba.copy(raw, rowStart + 1, y * stride, (y + 1) * stride);
  }
  const compressed = deflateSync(raw, { level: 6 });

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr.writeUInt8(8, 8); // bit depth
  ihdr.writeUInt8(6, 9); // RGBA
  ihdr.writeUInt8(0, 10); // compression
  ihdr.writeUInt8(0, 11); // filter
  ihdr.writeUInt8(0, 12); // interlace

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
}

// Signed distance helpers for clean anti-aliased vector rasterization
function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function sdRoundRect(px, py, cx, cy, hw, hh, r) {
  const qx = Math.abs(px - cx) - hw + r;
  const qy = Math.abs(py - cy) - hh + r;
  const mx = Math.max(qx, 0);
  const my = Math.max(qy, 0);
  return Math.hypot(mx, my) + Math.min(Math.max(qx, qy), 0) - r;
}

function sdSegment(px, py, ax, ay, bx, by) {
  const pax = px - ax;
  const pay = py - ay;
  const bax = bx - ax;
  const bay = by - ay;
  const h = clamp((pax * bax + pay * bay) / (bax * bax + bay * bay), 0, 1);
  return Math.hypot(pax - bax * h, pay - bay * h);
}

function blendPixel(buf, idx, r, g, b, a) {
  const srcA = clamp(a, 0, 1);
  if (srcA <= 0) return;
  const dstA = buf[idx + 3] / 255;
  const outA = srcA + dstA * (1 - srcA);
  if (outA <= 0) return;
  buf[idx] = Math.round((r * srcA + buf[idx] * dstA * (1 - srcA)) / outA);
  buf[idx + 1] = Math.round((g * srcA + buf[idx + 1] * dstA * (1 - srcA)) / outA);
  buf[idx + 2] = Math.round((b * srcA + buf[idx + 2] * dstA * (1 - srcA)) / outA);
  buf[idx + 3] = Math.round(outA * 255);
}

function renderIcon({ size = 1024, transparentBg = false, scale = 1.0 }) {
  const buf = Buffer.alloc(size * size * 4);
  const half = size / 2;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;

      if (!transparentBg) {
        // Subtle radial gradient Rivian Forest Green (#26604A center -> #163B2C edges)
        const dx = (x - half) / half;
        const dy = (y - half * 0.85) / half;
        const dist = clamp(Math.hypot(dx, dy) / 1.4, 0, 1);
        const bgR = Math.round(38 + (20 - 38) * dist);
        const bgG = Math.round(96 + (54 - 96) * dist);
        const bgB = Math.round(74 + (41 - 74) * dist);
        buf[idx] = bgR;
        buf[idx + 1] = bgG;
        buf[idx + 2] = bgB;
        buf[idx + 3] = 255;
      }

      // Centered design coordinate system (0..1024), scaled for adaptive/splash safe zones
      const px = (x - half) / scale + half;
      const py = (y - half) / scale + half;

      // Subtle compass ring (Compass Gold #D99B26)
      const ringCenterY = 456;
      const ringDist = Math.abs(Math.hypot(px - 512, py - ringCenterY) - 275) - 18;
      const ringAlpha = 1 - smoothstep(-1.5, 1.5, ringDist);
      if (ringAlpha > 0) {
        blendPixel(buf, idx, 217, 155, 38, ringAlpha * 0.94);
      }

      // Inner dark glass circle for crisp contrast
      const innerDist = Math.hypot(px - 512, py - ringCenterY) - 242;
      const innerAlpha = 1 - smoothstep(-1.5, 1.5, innerDist);
      if (innerAlpha > 0) {
        blendPixel(buf, idx, 18, 48, 37, innerAlpha * 0.88);
      }

      // Crisp warm-stone checkmark (#F4F3EE)
      const seg1 = sdSegment(px, py, 386, ringCenterY + 10, 474, ringCenterY + 98) - 32;
      const seg2 = sdSegment(px, py, 474, ringCenterY + 98, 654, ringCenterY - 92) - 32;
      const checkDist = Math.min(seg1, seg2);
      const checkAlpha = 1 - smoothstep(-1.5, 1.5, checkDist);
      if (checkAlpha > 0) {
        blendPixel(buf, idx, 244, 243, 238, checkAlpha);
      }

      // RedBrick Software 3-brick terracotta emblem tucked cleanly below ring
      const brickBaseY = 852;
      const bTop = sdRoundRect(px, py, 512, brickBaseY - 38, 44, 17, 6);
      const bLeft = sdRoundRect(px, py, 464, brickBaseY + 10, 44, 17, 6);
      const bRight = sdRoundRect(px, py, 560, brickBaseY + 10, 44, 17, 6);

      const topAlpha = 1 - smoothstep(-1.2, 1.2, bTop);
      const leftAlpha = 1 - smoothstep(-1.2, 1.2, bLeft);
      const rightAlpha = 1 - smoothstep(-1.2, 1.2, bRight);

      if (topAlpha > 0) blendPixel(buf, idx, 212, 80, 59, topAlpha);
      if (leftAlpha > 0) blendPixel(buf, idx, 184, 59, 42, leftAlpha);
      if (rightAlpha > 0) blendPixel(buf, idx, 224, 92, 70, rightAlpha);
    }
  }

  return encodePng(size, size, buf);
}

const iconPng = renderIcon({ size: 1024, transparentBg: false, scale: 0.92 });
writeFileSync(join(assetsDir, 'icon.png'), iconPng);
console.log(`Generated assets/icon.png (${iconPng.length} bytes)`);

const adaptivePng = renderIcon({ size: 1024, transparentBg: true, scale: 0.68 });
writeFileSync(join(assetsDir, 'adaptive-icon.png'), adaptivePng);
console.log(`Generated assets/adaptive-icon.png (${adaptivePng.length} bytes)`);

const splashPng = renderIcon({ size: 1024, transparentBg: true, scale: 0.56 });
writeFileSync(join(assetsDir, 'splash-icon.png'), splashPng);
console.log(`Generated assets/splash-icon.png (${splashPng.length} bytes)`);
