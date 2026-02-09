"use client"

import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

interface HeroSectionProps {
  searchQuery: string
  onSearchChange: (query: string) => void
}

export function HeroSection({ searchQuery, onSearchChange }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-border/50 bg-card py-16 md:py-24">
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23000000' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />
      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            Tu portal de lectura
          </p>
          <h1 className="mb-4 text-balance font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Explora el mundo a traves de los libros
          </h1>
          <p className="mb-8 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Descubre una coleccion cuidadosamente seleccionada de obras maestras de la
            literatura. Lee las resenias, explora los detalles y descarga tus favoritos en PDF.
          </p>
          <div className="relative mx-auto max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar por titulo, autor o genero..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="h-12 rounded-full border-border bg-background pl-10 pr-4 text-sm shadow-sm transition-shadow focus-visible:shadow-md"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
