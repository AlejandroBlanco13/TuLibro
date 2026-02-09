"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { BooksGrid } from "@/components/books-grid"
import { BookDetailModal } from "@/components/book-detail-modal"
import { books, genres, type Book } from "@/lib/books-data"
import { useState, useMemo, Suspense } from "react"
import { BookOpen, ChevronRight } from "lucide-react"

function GenerosContent() {
  const searchParams = useSearchParams()
  const genreFromUrl = searchParams.get("g") ?? null

  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const genreBooks = useMemo(() => {
    if (!genreFromUrl) return []
    return books.filter((book) => book.genre === genreFromUrl)
  }, [genreFromUrl])

  const genreCounts = useMemo(() => {
    return genres.map((genre) => ({
      genre,
      count: books.filter((b) => b.genre === genre).length,
    }))
  }, [])

  const handleSelectBook = (book: Book) => {
    setSelectedBook(book)
    setModalOpen(true)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border/50 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
            <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-foreground">
                Inicio
              </Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-foreground">Géneros</span>
            </div>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Explorar por género
            </h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Elige un género para ver todos los libros disponibles en esa categoría.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
          <h2 className="mb-6 font-serif text-xl font-semibold text-foreground">
            Todos los géneros
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {genreCounts.map(({ genre, count }) => {
              const isActive = genreFromUrl === genre
              return (
                <Link
                  key={genre}
                  href={isActive ? "/generos" : `/generos?g=${encodeURIComponent(genre)}`}
                  className={`flex items-center justify-between rounded-xl border px-4 py-4 transition-all hover:shadow-md ${
                    isActive
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-foreground hover:border-primary/50"
                  }`}
                >
                  <span className="flex items-center gap-2 font-medium">
                    <BookOpen className="h-5 w-5 shrink-0 opacity-70" />
                    {genre}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-sm ${
                      isActive ? "bg-primary/20" : "bg-muted"
                    }`}
                  >
                    {count} {count === 1 ? "libro" : "libros"}
                  </span>
                </Link>
              )
            })}
          </div>
        </section>

        {genreFromUrl && (
          <section className="border-t border-border/50 bg-muted/20">
            <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  {genreFromUrl}
                </h2>
                <Link
                  href="/generos"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Ver todos los géneros
                </Link>
              </div>
              <BooksGrid books={genreBooks} onSelectBook={handleSelectBook} />
            </div>
          </section>
        )}
      </main>

      <SiteFooter />

      <BookDetailModal
        book={selectedBook}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  )
}

export default function GenerosPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-muted-foreground">Cargando...</p>
        </div>
      }
    >
      <GenerosContent />
    </Suspense>
  )
}
