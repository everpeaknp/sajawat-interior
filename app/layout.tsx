import React from "react"
import type { Metadata } from 'next'
import "@fontsource-variable/dm-sans"
import { Analytics } from '@vercel/analytics/next'
import { Header } from '@/components/header'
import { ScrollToTop } from '@/components/scroll-to-top'
import { ChatNow } from '@/components/chat-now'
import { PageMotion } from "@/components/page-motion"
import "lenis/dist/lenis.css"
import "./globals.css"
import "./experience.css"
import "./curves.css"
import "./shadows.css"

export const metadata: Metadata = {
  title: 'Sajawat Interiors | Pokhara',
  description: 'Sajawat Interiors offers modular kitchen design, furniture design and interior work in Pokhara, Nepal. Browse room ideas and book a consultation.',
  icons: {
    icon: '/images/sajawat-logo.png',
    shortcut: '/images/sajawat-logo.png',
    apple: '/images/sajawat-logo.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-background text-foreground">
        <PageMotion />
        <Header />
        {children}
        {process.env.VERCEL && <Analytics />}
        <ChatNow floating />
        <ScrollToTop />
      </body>
    </html>
  )
}
