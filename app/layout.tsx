import React from "react"
import type { Metadata } from 'next'
import { Lora, Inter } from 'next/font/google'

import './globals.css'

const _lora = Lora({ subsets: ['latin'], variable: '--font-serif' })
const _inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'Biblioteca de Alejandria - Tu portal de lectura',
  description: 'Explora, lee y descarga libros en formato PDF. Biblioteca de Alejandria por Alejandro Blanco.',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
