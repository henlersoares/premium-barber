import type { Metadata } from 'next'
import { Inter, Oswald } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const oswald = Oswald({ subsets: ['latin'], variable: '--font-oswald' })

export const metadata: Metadata = {
  title: 'Premium Barber | Estilo e Tradição',
  description: 'Barbearia premium com serviços de alta qualidade. Corte, barba, sobrancelha e pigmentação em um ambiente sofisticado.',
  keywords: 'barbearia, corte masculino, barba, premium barber',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-br">
      <body className={`${inter.variable} ${oswald.variable} font-body bg-dark text-white`}>
        {children}
      </body>
    </html>
  )
}