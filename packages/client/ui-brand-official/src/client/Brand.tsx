import type { HeroBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-conversation/client'
import type { SidebarBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-sidebar/client'
import css from './Brand.module.css'
import sayuxMarkUrl from './assets/sayux-mark.svg'

/**
 * Render the SayUx shark-fin mark for every brand seat.
 * @param props - Host-supplied mark size in pixels.
 * @returns the SayUx mark as a decorative image.
 */
export function OfficialBrandMark({ size }: SidebarBrandMarkOwnerProps | HeroBrandMarkOwnerProps) {
  return <img src={sayuxMarkUrl} width={size} height={size} alt="" aria-hidden="true" draggable={false} />
}

/**
 * Render the SayUx wordmark without repeating the independently slotted mark.
 * @returns the SayUx name artwork.
 */
export function OfficialBrandName() {
  return <span className={css.wordmark} aria-hidden="true">SayUx</span>
}
