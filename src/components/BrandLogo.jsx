export const TS_ICON_PATH =
  'M0 171V74C0 44 19 31 44 31H62V0H86V31H120.5V55.5H86V78C86 93 123.5 95 123.5 129C123.5 156 105 171 80 171H0ZM24.5 146.5V76C24.5 61 31 55.5 46 55.5H62V84C62 108 99 108 99 129C99 140 92 146.5 79 146.5H24.5Z'

export const BRAND_VIEWBOX = '0 0 672 181'

export function BrandWordText() {
  return (
    <text
      x="152"
      y="118.5"
      fill="#FFFFFF"
      fontFamily='"Space Grotesk", "Poppins", sans-serif'
      fontSize="95"
      fontWeight="700"
      letterSpacing="-1.4"
      textLength="519"
      lengthAdjust="spacing"
    >
      TechSapana
    </text>
  )
}

export function BrandTagText() {
  return (
    <text
      x="152"
      y="172.5"
      fill="#D4DCEB"
      fontFamily='"Ubuntu", "Poppins", sans-serif'
      fontSize="32"
      fontWeight="400"
      letterSpacing="0.15"
      textLength="514"
      lengthAdjust="spacing"
    >
      Turning Dreams Into Digital Reality
    </text>
  )
}

export default function BrandLogo({ id, className = 'h-10 sm:h-12 w-auto shrink-0' }) {
  return (
    <svg
      id={id}
      viewBox={BRAND_VIEWBOX}
      width="672"
      height="181"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="TechSapana"
      className={className}
      style={{ aspectRatio: '672 / 181' }}
    >
      <path
        fill="#FFFFFF"
        fillRule="evenodd"
        clipRule="evenodd"
        d={TS_ICON_PATH}
      />
      <BrandWordText />
      <BrandTagText />
    </svg>
  )
}
