'use client'
import * as React from 'react'
import { Portal as OriginalPortal } from '@olympus-compat-original-radix-portal'

/** Internal portal bridge. Outside a boundary Radix keeps its default container. */
export const PortalContainer = React.createContext<HTMLElement | null>(null)
type PortalProps = React.ComponentProps<typeof OriginalPortal>
export const Portal = React.forwardRef<
  React.ElementRef<typeof OriginalPortal>,
  PortalProps
>(function Portal(props, ref) {
  const scopedContainer = React.useContext(PortalContainer)
  return (
    <OriginalPortal
      {...props}
      container={props.container ?? scopedContainer ?? undefined}
      ref={ref}
    />
  )
})
export const Root = Portal
