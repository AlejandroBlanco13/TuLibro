"use client"

import { useState, useMemo } from "react"
import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { StatsBar } from "@/components/stats-bar"
import { GenreFilter } from "@/components/genre-filter"
import { BooksGrid } from "@/components/books-grid"
import { BookDetailModal } from "@/components/book-detail-modal"
import { SiteFooter } from "@/components/site-footer"
import { books, genres, type Book } from "@/lib/books-data"

export default function Page() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeGenre, setActiveGenre] = useState<string | null>(null)
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch =
        searchQuery === "" ||
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.genre.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesGenre = activeGenre === null || book.genre === activeGenre

      return matchesSearch && matchesGenre
    })
  }, [searchQuery, activeGenre])

  const handleSelectBook = (book: Book) => {
    setSelectedBook(book)
    setModalOpen(true)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <HeroSection searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <StatsBar />

      <main className="flex-1">
        <section id="catalogo" className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
                Catalogo de Libros
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {filteredBooks.length} {filteredBooks.length === 1 ? "libro encontrado" : "libros encontrados"}
              </p>
            </div>
            <GenreFilter
              genres={genres}
              activeGenre={activeGenre}
              onGenreChange={setActiveGenre}
            />
          </div>

          <BooksGrid books={filteredBooks} onSelectBook={handleSelectBook} />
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
