#!/usr/bin/env node
/**
 * Generates crisp 1024x1024 Expo icons from assets/redbrick-r-logo.png
 * using macOS CoreGraphics via Swift (high-quality interpolation).
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const assetsDir = join(__dirname, '..', 'assets');
const sourceLogo = join(assetsDir, 'redbrick-r-logo.png');

if (!existsSync(sourceLogo)) {
  console.error(`Missing source logo: ${sourceLogo}`);
  process.exit(1);
}

if (process.platform !== 'darwin') {
  console.error('scripts/generate-assets.mjs requires macOS (swift + AppKit).');
  process.exit(1);
}

const swiftScript = `
import AppKit
import CoreGraphics
import Foundation

let args = CommandLine.arguments
guard args.count == 5,
      let heightFraction = Double(args[3]) else {
    fputs("Usage: script <src> <dst> <heightFraction> <opaqueWhite:true|false>\\n", stderr)
    exit(1)
}

let srcPath = args[1]
let dstPath = args[2]
let opaqueWhite = args[4] == "true"
let canvasSize = 1024

guard let srcImage = NSImage(contentsOfFile: srcPath) else {
    fputs("Failed to load image: \\(srcPath)\\n", stderr)
    exit(1)
}

let srcRep = srcImage.representations.first
let srcW = Double(srcRep?.pixelsWide ?? Int(srcImage.size.width))
let srcH = Double(srcRep?.pixelsHigh ?? Int(srcImage.size.height))
let aspect = srcW / srcH

let drawH = Double(canvasSize) * heightFraction
let drawW = drawH * aspect
let drawX = (Double(canvasSize) - drawW) / 2.0
let drawY = (Double(canvasSize) - drawH) / 2.0

guard let colorSpace = CGColorSpace(name: CGColorSpace.sRGB),
      let ctx = CGContext(
        data: nil,
        width: canvasSize,
        height: canvasSize,
        bitsPerComponent: 8,
        bytesPerRow: canvasSize * 4,
        space: colorSpace,
        bitmapInfo: opaqueWhite
            ? CGImageAlphaInfo.noneSkipLast.rawValue
            : CGImageAlphaInfo.premultipliedLast.rawValue
      ) else {
    fputs("Failed to create CGContext\\n", stderr)
    exit(1)
}

ctx.interpolationQuality = .high

if opaqueWhite {
    ctx.setFillColor(red: 1.0, green: 1.0, blue: 1.0, alpha: 1.0)
    ctx.fill(CGRect(x: 0, y: 0, width: canvasSize, height: canvasSize))
} else {
    ctx.clear(CGRect(x: 0, y: 0, width: canvasSize, height: canvasSize))
}

var rect = CGRect(x: 0, y: 0, width: srcImage.size.width, height: srcImage.size.height)
guard let cgImage = srcImage.cgImage(forProposedRect: &rect, context: nil, hints: nil) else {
    fputs("Failed to obtain CGImage\\n", stderr)
    exit(1)
}

ctx.draw(cgImage, in: CGRect(x: drawX, y: drawY, width: drawW, height: drawH))

guard let outputCG = ctx.makeImage() else {
    fputs("Failed to make output CGImage\\n", stderr)
    exit(1)
}

let rep = NSBitmapImageRep(cgImage: outputCG)
guard let pngData = rep.representation(using: .png, properties: [:]) else {
    fputs("Failed to encode PNG\\n", stderr)
    exit(1)
}

try pngData.write(to: URL(fileURLWithPath: dstPath))
`;

const tempDir = mkdtempSync(join(tmpdir(), 'redbrick-assets-'));
const scriptPath = join(tempDir, 'render.swift');
writeFileSync(scriptPath, swiftScript);

try {
  const outputs = [
    { file: 'icon.png', heightFraction: '0.78', opaqueWhite: 'true' },
    { file: 'adaptive-icon.png', heightFraction: '0.60', opaqueWhite: 'false' },
    { file: 'splash-icon.png', heightFraction: '0.52', opaqueWhite: 'false' }
  ];

  for (const out of outputs) {
    const dst = join(assetsDir, out.file);
    execFileSync('swift', [scriptPath, sourceLogo, dst, out.heightFraction, out.opaqueWhite], {
      stdio: 'inherit'
    });
    console.log(`Generated assets/${out.file}`);
  }
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}
