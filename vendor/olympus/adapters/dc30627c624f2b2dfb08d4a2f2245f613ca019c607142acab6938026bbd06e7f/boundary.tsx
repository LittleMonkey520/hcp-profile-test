'use client'
import * as React from 'react'
import { PortalContainer } from './portal'

export type OlympusPackageBoundaryProps = {
  brand: 'zeta' | 'athenaos'
  theme: 'light' | 'dark'
  children: React.ReactNode
  className?: string
}

/** Isolates package tokens and routes package portals into the same theme. */
export function OlympusPackageBoundary({
  brand,
  theme,
  children,
  className,
}: OlympusPackageBoundaryProps) {
  const [container, setContainer] = React.useState<HTMLDivElement | null>(null)
  return (
    <div
      ref={setContainer}
      data-olympus-package=""
      data-brand={brand}
      className={
        [theme === 'dark' ? 'dark' : '', className].filter(Boolean).join(' ') ||
        undefined
      }
    >
      <PortalContainer.Provider value={container}>
        {children}
      </PortalContainer.Provider>
    </div>
  )
}
