"use client"

import Link from "next/link"
import { BookOpen } from "lucide-react"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="text-xl font-serif font-bold tracking-tight text-foreground">
            Biblioteca de Alejandria
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Catalogo
          </Link>
          <Link
            href="/generos"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Generos
          </Link>
          <Link
            href="/populares"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Populares
          </Link>
        </nav>
      </div>
    </header>
  )
}
