import type { HeroBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-conversation/client'
import type { SidebarBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-sidebar/client'
import css from './Brand.module.css'

/**
 * Render the SayUx little-shark mark for every brand seat.
 * @param props - Host-supplied mark size in pixels.
 * @returns the SayUx mark as decorative SVG.
 */
export function OfficialBrandMark({ size }: SidebarBrandMarkOwnerProps | HeroBrandMarkOwnerProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="20 20 472 472"
      fill="none"
      aria-hidden="true"
    >
      <rect x="20" y="20" width="472" height="472" rx="124" fill="#1178F0" />
      <circle cx="368" cy="145" r="118" fill="#55C7FF" opacity=".38" />
      <circle cx="123" cy="405" r="102" fill="#0753B8" opacity=".38" />
      <g transform="translate(15 9) scale(.94)">
        <path fill="#F5FCFF" d="M92 271C110 214 185 177 276 180C363 183 421 222 452 275C421 335 360 372 274 372C187 372 116 333 92 271Z" />
        <path fill="#F5FCFF" d="M424 254C450 235 471 201 485 174C500 214 492 250 474 279C494 313 500 350 482 387C463 357 444 328 419 310Z" />
        <path fill="#F5FCFF" d="M242 194C262 141 304 101 358 88C350 126 361 162 397 204Z" />
        <path fill="#A9E4FF" d="M224 330C264 319 307 338 338 382C296 382 259 367 232 345Z" />
        <path d="M107 289C143 315 181 326 224 318" fill="none" stroke="#0B3A70" strokeWidth="9" strokeLinecap="round" />
        <circle cx="184" cy="257" r="17" fill="#0B3A70" />
        <circle cx="178" cy="251" r="6" fill="#FFFFFF" />
        <g fill="none" stroke="#72D0FF" strokeWidth="7" strokeLinecap="round">
          <path d="M318 279C330 279 340 286 343 297" />
          <path d="M290 295C302 295 312 302 315 313" />
          <path d="M265 310C277 310 287 317 290 328" />
        </g>
        <g fill="#FFFFFF">
          <circle cx="125" cy="166" r="10" opacity=".8" />
          <circle cx="149" cy="138" r="6" opacity=".65" />
          <circle cx="117" cy="136" r="4" opacity=".55" />
        </g>
      </g>
    </svg>
  )
}

/**
 * Render the SayUx wordmark without repeating the independently slotted mark.
 * @returns the SayUx name artwork.
 */
export function OfficialBrandName() {
  return <span className={css.wordmark} aria-hidden="true">SayUx</span>
}
