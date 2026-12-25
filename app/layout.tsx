import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import { MotionProvider } from '@/components/motion-provider'
import './globals.css'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' })
const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
})
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' })

export const metadata: Metadata = {
  title: 'Pratiksha Salunke — Full Stack Developer',
  description:
    'Portfolio of Salunke Pratiksha Nanasaheb, a full stack developer from India turning ideas into interactive digital experiences with React, Node.js, Express and MongoDB.',
  keywords: ['Pratiksha Salunke', 'Full Stack Developer', 'MERN', 'React', 'Node.js', 'Portfolio', 'India'],
  authors: [{ name: 'Salunke Pratiksha Nanasaheb' }],
  openGraph: {
    title: 'Pratiksha Salunke — Full Stack Developer',
    description: 'Turning ideas into interactive digital experiences.',
    type: 'website',
    images: ['/pratiksha.jpg'],
  },
  icons: { icon: '/icon.svg', apple: '/icon.svg' },
}

export const viewport: Viewport = {
  themeColor: '#050505',
  colorScheme: 'light',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-motion="on"
      className={`${dmSans.variable} ${instrument.variable} ${jetbrains.variable} bg-ink`}
    >
      <body className="grain antialiased">
        <MotionProvider>{children}</MotionProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
