#!/usr/bin/env node
/**
 * Generates crisp 1024x1024 Expo icons programmatically by rendering Rivian's
 * iconic horizontal LED light bar + twin stadium headlights above stacked
 * "Check" / "List" display typography using macOS CoreGraphics + CoreText.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const assetsDir = join(__dirname, '..', 'assets');

if (process.platform !== 'darwin') {
  console.error('scripts/generate-assets.mjs requires macOS (swift + AppKit).');
  process.exit(1);
}

const swiftScript = `
import AppKit
import CoreGraphics
import CoreText
import Foundation

let args = CommandLine.arguments
guard args.count == 4,
      let scale = Double(args[2]) else {
    fputs("Usage: script <dst> <scale> <drawBackground:true|false>\\n", stderr)
    exit(1)
}

let dstPath = args[1]
let drawBackground = args[3] == "true"
let canvasSize = 1024
let sizeD = Double(canvasSize)

guard let colorSpace = CGColorSpace(name: CGColorSpace.sRGB),
      let ctx = CGContext(
        data: nil,
        width: canvasSize,
        height: canvasSize,
        bitsPerComponent: 8,
        bytesPerRow: canvasSize * 4,
        space: colorSpace,
        bitmapInfo: drawBackground
            ? CGImageAlphaInfo.noneSkipLast.rawValue
            : CGImageAlphaInfo.premultipliedLast.rawValue
      ) else {
    fputs("Failed to create CGContext\\n", stderr)
    exit(1)
}

ctx.interpolationQuality = .high
ctx.setAllowsAntialiasing(true)
ctx.setShouldAntialias(true)

let unit = (sizeD * scale) / 256.0
let originX = (sizeD - 256.0 * unit) / 2.0
let originYTop = (sizeD - 256.0 * unit) / 2.0

func designRect(_ x: Double, _ y: Double, _ w: Double, _ h: Double) -> CGRect {
    let cgX = originX + x * unit
    let cgW = w * unit
    let cgH = h * unit
    let cgY = sizeD - (originYTop + (y + h) * unit)
    return CGRect(x: cgX, y: cgY, width: cgW, height: cgH)
}

func roundedRectPath(_ rect: CGRect, radius: CGFloat) -> CGPath {
    return CGPath(roundedRect: rect, cornerWidth: radius, cornerHeight: radius, transform: nil)
}

func srgbColor(_ r: Double, _ g: Double, _ b: Double, _ a: Double = 1.0) -> CGColor {
    return CGColor(colorSpace: colorSpace, components: [r, g, b, a])!
}

// 1. Background (opaque for app icon, transparent for adaptive/splash)
if drawBackground {
    let bgColors = [
        srgbColor(23.0/255.0, 36.0/255.0, 32.0/255.0, 1.0), // #172420 top
        srgbColor(11.0/255.0, 18.0/255.0, 16.0/255.0, 1.0)  // #0B1210 bottom
    ] as CFArray
    if let bgGradient = CGGradient(colorsSpace: colorSpace, colors: bgColors, locations: [0.0, 1.0]) {
        ctx.drawLinearGradient(
            bgGradient,
            start: CGPoint(x: sizeD / 2.0, y: sizeD),
            end: CGPoint(x: sizeD / 2.0, y: 0.0),
            options: [.drawsBeforeStartLocation, .drawsAfterEndLocation]
        )
    }

    // Subtle emerald atmospheric glow behind the LED light bar
    let glowColors = [
        srgbColor(34.0/255.0, 78.0/255.0, 61.0/255.0, 0.38),
        srgbColor(34.0/255.0, 78.0/255.0, 61.0/255.0, 0.0)
    ] as CFArray
    if let radial = CGGradient(colorsSpace: colorSpace, colors: glowColors, locations: [0.0, 1.0]) {
        let center = CGPoint(x: sizeD / 2.0, y: sizeD - (originYTop + 65.0 * unit))
        ctx.drawRadialGradient(
            radial,
            startCenter: center,
            startRadius: 0.0,
            endCenter: center,
            endRadius: 155.0 * unit,
            options: []
        )
    }
} else {
    ctx.clear(CGRect(x: 0, y: 0, width: sizeD, height: sizeD))
}

// 2. Rivian Iconic Horizontal Light Bar + Twin Stadium Headlights
let glowColor = srgbColor(0.84, 1.0, 0.94, 0.55)
let barRect = designRect(18, 59, 220, 10.5)
let barPath = roundedRectPath(barRect, radius: CGFloat(5.25 * unit))

let leftLampRect = designRect(41, 34, 42, 60)
let leftLampPath = roundedRectPath(leftLampRect, radius: CGFloat(21.0 * unit))
let rightLampRect = designRect(173, 34, 42, 60)
let rightLampPath = roundedRectPath(rightLampRect, radius: CGFloat(21.0 * unit))

// 2a. Horizontal LED bar with white-mint glow
ctx.saveGState()
ctx.setShadow(offset: .zero, blur: CGFloat(10.0 * unit), color: glowColor)
ctx.addPath(barPath)
ctx.setFillColor(srgbColor(246.0/255.0, 255.0/255.0, 250.0/255.0, 1.0)) // #F6FFFA
ctx.fillPath()
ctx.restoreGState()

// 2b. Dark recessed lamp housings (shadow off so interior doesn't cast white glow)
ctx.saveGState()
ctx.setFillColor(srgbColor(14.0/255.0, 25.0/255.0, 22.0/255.0, 1.0)) // #0E1916
ctx.addPath(leftLampPath)
ctx.fillPath()
ctx.addPath(rightLampPath)
ctx.fillPath()
ctx.restoreGState()

// 2c. Crisp glowing white stadium rings
ctx.saveGState()
ctx.setShadow(offset: .zero, blur: CGFloat(10.0 * unit), color: glowColor)
ctx.setStrokeColor(srgbColor(1.0, 1.0, 1.0, 1.0))
ctx.setLineWidth(CGFloat(7.5 * unit))
ctx.addPath(leftLampPath)
ctx.strokePath()
ctx.addPath(rightLampPath)
ctx.strokePath()
ctx.restoreGState()

// 2d. Inner soft diffuser capsules & bright vertical LED cores
let leftDiffuser = roundedRectPath(designRect(54, 46, 16, 36), radius: CGFloat(8.0 * unit))
let rightDiffuser = roundedRectPath(designRect(186, 46, 16, 36), radius: CGFloat(8.0 * unit))
ctx.saveGState()
ctx.setFillColor(srgbColor(230.0/255.0, 255.0/255.0, 245.0/255.0, 0.18))
ctx.addPath(leftDiffuser)
ctx.fillPath()
ctx.addPath(rightDiffuser)
ctx.fillPath()

let leftCore = roundedRectPath(designRect(58.75, 50, 6.5, 28), radius: CGFloat(3.25 * unit))
let rightCore = roundedRectPath(designRect(190.75, 50, 6.5, 28), radius: CGFloat(3.25 * unit))
ctx.setFillColor(srgbColor(1.0, 1.0, 1.0, 1.0))
ctx.addPath(leftCore)
ctx.fillPath()
ctx.addPath(rightCore)
ctx.fillPath()
ctx.restoreGState()

// 3. Stacked "Check" / "List" display typography rendered via CoreText
func drawCenteredLine(_ text: String, centerYDesign: Double, fontSizeDesign: Double) {
    let font = NSFont.systemFont(ofSize: CGFloat(fontSizeDesign * unit), weight: .heavy)
    let color = NSColor(srgbRed: 246.0/255.0, green: 255.0/255.0, blue: 250.0/255.0, alpha: 1.0) // #F6FFFA
    let attrs: [NSAttributedString.Key: Any] = [
        .font: font,
        .foregroundColor: color,
        .kern: CGFloat(-0.6 * unit)
    ]
    let attrString = NSAttributedString(string: text, attributes: attrs)
    let line = CTLineCreateWithAttributedString(attrString)
    let bounds = CTLineGetBoundsWithOptions(line, .useGlyphPathBounds)
    let centerX = sizeD / 2.0
    let centerY = sizeD - (originYTop + centerYDesign * unit)

    ctx.textMatrix = .identity
    ctx.textPosition = CGPoint(
        x: centerX - (bounds.origin.x + bounds.width / 2.0),
        y: centerY - (bounds.origin.y + bounds.height / 2.0)
    )
    CTLineDraw(line, ctx)
}

ctx.saveGState()
ctx.setShadow(
    offset: .zero,
    blur: CGFloat(4.5 * unit),
    color: srgbColor(0.84, 1.0, 0.94, 0.24)
)
drawCenteredLine("Check", centerYDesign: 142.0, fontSizeDesign: 54.0)
drawCenteredLine("List", centerYDesign: 194.0, fontSizeDesign: 54.0)
ctx.restoreGState()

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
    { file: 'icon.png', scale: '1.00', drawBackground: 'true' },
    { file: 'adaptive-icon.png', scale: '0.64', drawBackground: 'false' },
    { file: 'splash-icon.png', scale: '0.56', drawBackground: 'false' }
  ];

  for (const out of outputs) {
    const dst = join(assetsDir, out.file);
    execFileSync('swift', [scriptPath, dst, out.scale, out.drawBackground], {
      stdio: 'inherit'
    });
    console.log(`Generated assets/${out.file}`);
  }
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}
