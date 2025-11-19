import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'FixNow - Your Solution',
  description: 'Professional landing page optimized for SEO',
  keywords: 'fixnow, solution, professional',
  openGraph: {
    title: 'FixNow - Your Solution',
    description: 'Professional landing page optimized for SEO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FixNow - Your Solution',
    description: 'Professional landing page optimized for SEO',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

