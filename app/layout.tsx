import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Mazza Tattoo - Estúdio de Tatuagem Realista',
  description: 'Estúdio especializado em tatuagens realistas e artísticas. Transforme sua ideia em arte na pele.',
  keywords: 'tatuagem, tattoo, realismo, estúdio de tatuagem, tatuador',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="font-sans">
        {children}
      </body>
    </html>
  )
}
