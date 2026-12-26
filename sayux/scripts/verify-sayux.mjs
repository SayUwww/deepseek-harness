/**
 * Fast invariant check for the SayUx downstream customization.
 * Run with: node sayux/scripts/verify-sayux.mjs
 */
import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
const failures = []

function source(relativePath) {
  const path = join(root, relativePath)
  if (!existsSync(path)) {
    failures.push(`missing file: ${relativePath}`)
    return ''
  }
  return readFileSync(path, 'utf8')
}

function expect(label, condition) {
  if (!condition) failures.push(label)
}

function includes(label, relativePath, needle) {
  expect(`${label} (${relativePath})`, source(relativePath).includes(needle))
}

const homePaths = 'packages/util/home-paths/src/index.ts'
includes('default home is .sayux', homePaths, "DSH_HOME_DIR_NAME = '.sayux'")
includes('DSH_HOME override stays available', homePaths, "DSH_HOME_ENV = 'DSH_HOME'")

const buildEnvironment = 'scripts/client-build-environment.ts'
includes('official title is SayUx', buildEnvironment, "DSH_CLIENT_TITLE: 'SayUx'")
includes('default build title is SayUx', buildEnvironment, "DSH_CLIENT_TITLE: inherited.DSH_CLIENT_TITLE ?? 'SayUx'")
includes('local unsigned packaging profile keeps SayUx title', buildEnvironment, "DSH_CLIENT_BUILD_PROFILE: 'local',\n      DSH_CLIENT_TITLE: 'SayUx'")

const brandCopy = 'packages/client/locale/src/brand-copy.ts'
includes('product copy is projected to SayUx', brandCopy, "const SAYUX_PRODUCT_NAME = 'SayUx'")
includes('Chinese tagline is 倾听感受思考', brandCopy, "const SAYUX_ZH_TAGLINE = '倾听感受思考'")
includes('upstream tagline remains the source key', brandCopy, "const UPSTREAM_ZH_TAGLINE = '探索未至之境'")

const desktopCopy = 'apps/desktop/src/brand-copy.ts'
includes('desktop product name is SayUx', desktopCopy, "DESKTOP_PRODUCT_NAME = 'SayUx'")
includes('desktop native sign-in is off', desktopCopy, 'DESKTOP_ACCOUNT_SIGN_IN_ENABLED = false')

const brand = 'packages/client/ui-brand-official/src/client/Brand.tsx'
includes('brand mark uses the shark-fin source', brand, "from './assets/sayux-mark.svg'")
includes('brand wordmark says SayUx', brand, 'aria-hidden="true">SayUx</span>')
includes('wordmark uses the brand font', 'packages/client/ui-brand-official/src/client/Brand.module.css', '--dsw-font-family-brand')
const clientMark = 'packages/client/ui-brand-official/src/client/assets/sayux-mark.svg'
includes('client mark uses the supplied fin fill', clientMark, 'fill="#8EAEC3"')
includes('client mark uses the supplied outline', clientMark, 'stroke="#32505F"')
includes('client mark uses the supplied pale tile', clientMark, 'fill="#E6EBEE"')
const brandEntry = source('packages/client/ui-brand-official/src/client/index.ts')
expect('official whale frame is not registered', !brandEntry.includes('PixelWhale') && !brandEntry.includes("'conversation.hero.frame'"))
expect('hero mark is occupied by SayUx', brandEntry.includes("'conversation.hero.brand.mark'"))

includes('base disables native sign-in', 'packages/bundle/base/cordis.patch.yml', 'signInEnabled: false')
includes('base disables account-billed model routes', 'packages/bundle/base/cordis.patch.yml', "- id: llm-deepseek-account\n      name: '@deepseek-ai/dsh-llm-deepseek-account'\n      disabled: true")
includes('base disables the built-in DeepSeek API-key model', 'packages/bundle/base/cordis.patch.yml', "- id: llm-deepseek\n      name: '@deepseek-ai/dsh-llm-deepseek-api-key'\n      disabled: true")
includes('base preselects no built-in model', 'packages/bundle/base/cordis.patch.yml', "- id: agent-default-model\n      name: '@deepseek-ai/dsh-agent-default-model'\n      config:\n        # SayUx does not preselect a built-in provider or model. Once the user\n        # adds a supported provider, the model picker saves the real selection.\n        provider: ''\n        model: ''")
includes('DeepSeek-only session-log feedback upload is disabled', 'packages/bundle/base/cordis.patch.yml', "- id: session-log-deepseek\n      name: '@deepseek-ai/dsh-session-log-deepseek'\n      # This opt-in uploads logs alongside DeepSeek API requests. SayUx ships\n      # no built-in DeepSeek model, so the related General-settings control is\n      # not relevant and the provider stays dormant.\n      disabled: true")
includes('web settings account entry is disabled', 'packages/bundle/web-app/cordis.patch.yml', "- id: ui-settings-account\n      name: '@deepseek-ai/dsh-client-ui-settings-account'\n      disabled: true")
includes('web account notifications are disabled', 'packages/bundle/web-app/cordis.patch.yml', "- id: ui-account-notifications\n      name: '@deepseek-ai/dsh-client-ui-account-notifications'\n      disabled: true")
includes('DeepSeek account chat import is disabled', 'packages/bundle/web-app/cordis.patch.yml', "- id: deepseek-chat-import\n      name: '@deepseek-ai/dsh-deepseek-chat-import'\n      disabled: true")
includes('account service rejects disabled sign-in', 'packages/account/deepseek-account/src/index.ts', "if (!this.signInEnabled) throw new Error('deepseek-account: sign-in is disabled in this deployment')")
includes('desktop welcome can hide sign-in', 'apps/desktop/src/client/WelcomePage.tsx', 'api.signInEnabled !== false')

includes('web manifest name is SayUx', 'apps/web/public/manifest.webmanifest', '"name": "SayUx"')
includes('web shell default title is SayUx', 'apps/web/index.html', '<title>SayUx</title>')
includes('desktop packaging product name is SayUx', 'apps/desktop/scripts/desktop-build-paths.mjs', "DESKTOP_PRODUCT_NAME = 'SayUx'")
includes('desktop package artifacts use sayux-', 'apps/desktop/scripts/electron-builder-config.mjs', 'DESKTOP_ARTIFACT_NAME')
includes('desktop executable publisher metadata is SayUx', 'apps/desktop/package.json', '"name": "SayUx"')
includes('packaged desktop user-data identity is separate from upstream', 'apps/desktop/scripts/electron-builder-config.mjs', "name: 'sayux-desktop',\n      productName: DESKTOP_PRODUCT_NAME,")
includes('desktop skips DeepSeek credential welcome', 'apps/desktop/src/brand-copy.ts', 'export const DESKTOP_CREDENTIAL_WELCOME_ENABLED = false')
includes('installer extraction report uses SayUx', 'apps/desktop/installer/extract-report.h', 'L"SayUx installer: extraction failed\\r\\n"')
includes('installer update status title uses SayUx', 'apps/desktop/installer/restart-status.h', 'SetWindowTextW(window, L"SayUx")')
includes('uninstall report uses SayUx', 'apps/desktop/installer/uninstall-report.h', 'L"SayUx uninstall report\\r\\n"')
expect('installer visible reports do not keep the old product name', ![
  'apps/desktop/installer/extract-report.h',
  'apps/desktop/installer/restart-banner.h',
  'apps/desktop/installer/restart-status.h',
  'apps/desktop/installer/uninstall-report.h',
  'apps/desktop/installer/uninstall.nsh',
].some(path => source(path).includes('DeepSeek Harness')))

const compatibility = [
  ['root package name', 'package.json', '"name": "@deepseek-ai/dsh-root"'],
  ['plugin brand package name', 'packages/client/ui-brand-official/package.json', '"name": "@deepseek-ai/dsh-client-ui-brand-official"'],
  ['plugin manifest key', 'packages/util/package-manifest/src/types.ts', 'package.json.dsh'],
  ['DeepSeek API-key adapter package remains available for explicit plugins', 'packages/bundle/base/cordis.patch.yml', "@deepseek-ai/dsh-llm-deepseek-api-key"],
  ['third-party model provider plugin remains mounted', 'packages/bundle/base/cordis.patch.yml', "@deepseek-ai/dsh-llm-pi-ai"],
]
for (const [label, path, needle] of compatibility) includes(label, path, needle)

const rasterAssets = [
  'apps/web/public/apple-touch-icon.png',
  'apps/web/public/icon-192.png',
  'apps/web/public/icon-512.png',
  'apps/web/public/icon-maskable-512.png',
  'apps/desktop/resources/icon.png',
  'apps/desktop/resources/icon-macos.png',
  'apps/desktop/resources/icon-windows.png',
  'apps/desktop/resources/tray-windows.ico',
  'apps/desktop/installer/assets/brand.png',
  'apps/desktop/installer/assets/brand-2x.png',
  'apps/desktop/installer/assets/brand-dark.png',
  'apps/desktop/installer/assets/brand-dark-2x.png',
  'apps/desktop/installer/assets/uninstaller-sidebar.png',
]
for (const asset of rasterAssets) {
  const path = join(root, asset)
  expect(`raster asset exists: ${asset}`, existsSync(path) && statSync(path).size > 1000)
}
const sourceIcon = source('sayux/branding/shark-icon.svg')
expect('shark SVG declares SayUx', sourceIcon.includes('<title id="title">SayUx</title>'))
expect('shark SVG is used by favicons', source('apps/web/public/favicon.svg') === sourceIcon)
expect('desktop SVG icon uses shark source', source('apps/desktop/resources/icon.svg') === sourceIcon)
expect('client mark uses shark source', source(clientMark) === sourceIcon)
expect('supplied fin reference image is archived', existsSync(join(root, 'sayux/branding/shark-fin-source.jpg')))

if (failures.length > 0) {
  console.error(`SayUx verification failed (${failures.length}):`)
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exitCode = 1
} else {
  console.log('SayUx verification passed: brand, sign-in removal, home path, and compatibility invariants are present.')
}
