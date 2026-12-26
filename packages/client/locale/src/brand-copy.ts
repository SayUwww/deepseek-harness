/**
 * Product-name projection for the SayUx build of the Web client.
 *
 * Upstream dictionaries keep their original source text. A build whose
 * compile-time title is `SayUx` applies these display replacements when a
 * dictionary entry is rendered, so upstream copy updates participate without
 * editing every locale file. The function changes only presentation text and
 * never touches manifest ids, namespaces, or plugin-facing APIs.
 */

const SAYUX_PRODUCT_NAME = 'SayUx'
const UPSTREAM_PRODUCT_NAME = 'DeepSeek Harness'
const SAYUX_ZH_TAGLINE = '倾听感受思考'
const UPSTREAM_ZH_TAGLINE = '探索未至之境'

/**
 * Apply SayUx product copy when this client build is branded as SayUx.
 * @param text - dictionary or manifest presentation text.
 * @param title - compiled client title; defaults to the public build variable.
 * @returns the display text for this build, leaving non-SayUx builds byte-for-byte unchanged.
 */
export function brandCopy(text: string, title: string | undefined = process.env.DSH_CLIENT_TITLE): string {
  if (title !== SAYUX_PRODUCT_NAME) return text
  return text
    .replaceAll(UPSTREAM_PRODUCT_NAME, SAYUX_PRODUCT_NAME)
    .replace(/\bDSH\b/gu, SAYUX_PRODUCT_NAME)
    .replaceAll(UPSTREAM_ZH_TAGLINE, SAYUX_ZH_TAGLINE)
}
