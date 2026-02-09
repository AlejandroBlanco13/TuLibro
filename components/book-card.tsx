"use client"

import Image from "next/image"
import { Star, BookOpen, Download } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Book } from "@/lib/books-data"

interface BookCardProps {
  book: Book
  onSelect: (book: Book) => void
}

export function BookCard({ book, onSelect }: BookCardProps) {
  return (
    <article
      className="group cursor-pointer overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
      onClick={() => onSelect(book)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <Image
          src={encodeURI(book.cover || "/placeholder.svg")}
          alt={`Portada de ${book.title}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-foreground/0 transition-colors duration-300 group-hover:bg-foreground/5" />
        <Badge className="absolute left-3 top-3 bg-primary text-primary-foreground">
          {book.genre}
        </Badge>
      </div>
      <div className="flex flex-col gap-3 p-4">
        <div>
          <h3 className="line-clamp-1 font-serif text-lg font-bold text-card-foreground">
            {book.title}
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">{book.author}</p>
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {book.description}
        </p>
        <div className="flex items-center justify-between border-t border-border pt-3">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span className="text-sm font-semibold text-card-foreground">{book.rating}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <BookOpen className="h-3.5 w-3.5" />
            <span>{book.pages} pags.</span>
          </div>
        </div>
      </div>
    </article>
  )
}
