/**
 * Render SayUx raster icons and installer artwork from the checked-in shark SVG.
 * Run from any directory with: node sayux/scripts/render-brand-assets.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
const sharp = createRequire(join(root, 'apps', 'web', 'package.json'))('sharp')
const sourcePath = join(root, 'sayux', 'branding', 'shark-icon.svg')
const source = readFileSync(sourcePath, 'utf8')

/** Write one raster rendered from an SVG string. */
async function png(svg, size, relativePath) {
  const output = join(root, relativePath)
  mkdirSync(dirname(output), { recursive: true })
  await sharp(Buffer.from(svg)).resize(size, size).png().toFile(output)
}

/** Render a transparent installer brand lockup. */
async function lockup(relativePath, width, height, dark) {
  const iconSize = Math.round(height * 0.54)
  const icon = await sharp(Buffer.from(source)).resize(iconSize, iconSize).png().toBuffer()
  const textColor = dark ? '#F9FAFB' : '#0F1115'
  const fontSize = Math.round(height * 0.205)
  const mark = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <text x="${width / 2}" y="${Math.round(height * 0.91)}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="${fontSize}" font-weight="700" letter-spacing="-0.5" fill="${textColor}">SayUx</text>
  </svg>`
  const output = join(root, relativePath)
  mkdirSync(dirname(output), { recursive: true })
  await sharp(Buffer.from(mark)).composite([{ input: icon, left: Math.round((width - iconSize) / 2), top: Math.round(height * 0.08) }]).png().toFile(output)
}

for (const path of [
  'apps/web/public/favicon.svg',
  'apps/web/public/favicon-dark.svg',
  'apps/desktop/resources/icon.svg',
  'apps/desktop/resources/icon-macos.svg',
  'apps/desktop/resources/icon-windows.svg',
  'packages/client/ui-brand-official/src/client/assets/sayux-mark.svg',
]) {
  writeFileSync(join(root, path), source)
}

await png(source, 180, 'apps/web/public/apple-touch-icon.png')
await png(source, 192, 'apps/web/public/icon-192.png')
await png(source, 512, 'apps/web/public/icon-512.png')
const maskable = source.replace('<rect x="20" y="20" width="472" height="472" rx="124" fill="#1178F0"/>', '<rect width="512" height="512" fill="#1178F0"/>')
await png(maskable, 512, 'apps/web/public/icon-maskable-512.png')
await png(source, 1104, 'apps/desktop/resources/icon.png')
await png(source, 1024, 'apps/desktop/resources/icon-macos.png')
await png(source, 1024, 'apps/desktop/resources/icon-windows.png')
await png(source, 256, 'sayux/branding/tray-windows-256.png')
await png(source, 512, 'sayux/branding/preview.png')

await lockup('apps/desktop/installer/assets/brand.png', 600, 196, false)
await lockup('apps/desktop/installer/assets/brand-2x.png', 1200, 392, false)
await lockup('apps/desktop/installer/assets/brand-dark.png', 600, 196, true)
await lockup('apps/desktop/installer/assets/brand-dark-2x.png', 1200, 392, true)
const sidebarIcon = await sharp(Buffer.from(source)).resize(124, 124).png().toBuffer()
await sharp({ create: { width: 164, height: 314, channels: 3, background: { r: 243, g: 244, b: 246 } } })
  .composite([{ input: sidebarIcon, left: 20, top: 95 }])
  .png()
  .toFile(join(root, 'apps/desktop/installer/assets/uninstaller-sidebar.png'))
await sharp(readFileSync(join(root, 'apps', 'desktop', 'renderer', 'assets', 'welcome-brand.svg')), { density: 144 })
  .png()
  .toFile(join(root, 'sayux', 'branding', 'welcome-preview.png'))

console.log('SayUx brand assets rendered.')
