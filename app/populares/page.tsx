"use client"

import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { BooksGrid } from "@/components/books-grid"
import { BookDetailModal } from "@/components/book-detail-modal"
import { books, type Book } from "@/lib/books-data"
import { useState, useMemo } from "react"
import { ChevronRight, Star } from "lucide-react"

export default function PopularesPage() {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const popularBooks = useMemo(() => {
    return [...books].sort((a, b) => b.rating - a.rating)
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
              <span className="text-foreground">Populares</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-8 w-8 fill-primary text-primary" />
              <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Los más valorados
              </h1>
            </div>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Libros ordenados por valoración. Los títulos mejor puntuados por los lectores.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
          <p className="mb-6 text-sm text-muted-foreground">
            {popularBooks.length} {popularBooks.length === 1 ? "libro" : "libros"} en la lista
          </p>
          <BooksGrid books={popularBooks} onSelectBook={handleSelectBook} />
        </section>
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
