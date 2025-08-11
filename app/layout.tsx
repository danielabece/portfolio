import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Daniela Becerril - Data Analyst',
  description: 'Professional data analyst with experience turning data into insights through cleaning, analysis, and visualization.',
  keywords: 'data analyst, data visualization, data cleaning, SQL, Python, business intelligence',
  authors: [{ name: 'Daniela Becerril' }],
  openGraph: {
    title: 'Daniela Becerril - Data Analyst',
    description: 'Professional data analyst with experience turning data into insights through cleaning, analysis, and visualization.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={geist.className}>{children}</body>
    </html>
  )
}