import type { Metadata } from 'next'
import { Noto_Serif_JP, Geist } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const notoSerifJP = Noto_Serif_JP({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-serif-jp"
})

const geist = Geist({ 
  subsets: ["latin"],
  variable: "--font-geist"
})

export const metadata: Metadata = {
  title: 'El Monchos 667 | Sushi Estilo Culiacán',
  description: 'Descubre el auténtico sushi estilo Culiacán. Experiencia gastronómica única con los mejores ingredientes y tradición culinaria.',
  generator: 'v0.app',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="bg-background">
      <body className={`${notoSerifJP.variable} ${geist.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
