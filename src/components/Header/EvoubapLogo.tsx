'use client'

import { useEffect, useState } from 'react'
import EvoubapButterfly from './EvoubapButterfly'

type EvoubapLogoProps = {
  className?: string
  ariaLabel?: string
}

const EvoubapLogo = ({ className, ariaLabel = 'Evoubap — IA, applications web et mobiles' }: EvoubapLogoProps) => {
  const [isScrolling, setIsScrolling] = useState(false)

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | null = null
    const onScroll = () => {
      setIsScrolling(true)
      if (timeoutId) clearTimeout(timeoutId)
      timeoutId = setTimeout(() => setIsScrolling(false), 180)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [])

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="10 58 570 160"
      fill="none"
      role="img"
      aria-label={ariaLabel}
      className={className}
    >
      <g transform="translate(30, 38)">
        <EvoubapButterfly flapping={isScrolling} idPrefix="evb-header" />
      </g>

      <g transform="translate(250, 130)">
        <text
          x="0"
          y="0"
          fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize="58"
          fontWeight="700"
          fill="#1E1B4B"
          letterSpacing="-2"
        >
          evoubap
        </text>
        <text
          x="4"
          y="28"
          fontFamily="'Helvetica Neue', Arial, sans-serif"
          fontSize="12"
          fontWeight="500"
          fill="#7C3AED"
          letterSpacing="6"
        >
          TRANSFORMATION DIGITALE
        </text>
      </g>
    </svg>
  )
}

export default EvoubapLogo
