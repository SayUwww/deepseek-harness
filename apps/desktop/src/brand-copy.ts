/** SayUx display-name projection for the Electron shell's upstream dictionaries. */

/** Product name shown by the desktop shell. */
export const DESKTOP_PRODUCT_NAME = 'SayUx'

/** SayUx ships without native DeepSeek account sign-in in the Electron welcome flow. */
export const DESKTOP_ACCOUNT_SIGN_IN_ENABLED = false

/**
 * SayUx has no built-in DeepSeek credential to collect before the workspace
 * opens. Users configure generic model providers inside Settings instead.
 */
export const DESKTOP_CREDENTIAL_WELCOME_ENABLED = false

/**
 * Replace only product-brand phrases; provider names and technical DSH identifiers stay intact.
 * @param text - localized shell copy.
 * @returns copy addressed to the SayUx product.
 */
export function desktopBrandCopy(text: string): string {
  return text
    .replaceAll('DeepSeek Harness', DESKTOP_PRODUCT_NAME)
    .replace(/\bDSH\b/gu, DESKTOP_PRODUCT_NAME)
    .replaceAll('探索未至之境', '倾听感受思考')
}
