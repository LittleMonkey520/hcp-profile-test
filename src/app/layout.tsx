import type { Metadata } from 'next'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: "HCP-profile test",
  description: "A new prototype",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-brand="zeta">
      <body><link rel="stylesheet" href="/olympus-package-compat.css" />{children}</body>
    </html>
  )
}
