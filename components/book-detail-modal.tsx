"use client"

import Image from "next/image"
import { Star, BookOpen, Calendar, Globe, Download, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import type { Book } from "@/lib/books-data"

interface BookDetailModalProps {
  book: Book | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function BookDetailModal({ book, open, onOpenChange }: BookDetailModalProps) {
  if (!book) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto border-border bg-card p-0">
        <div className="flex flex-col md:flex-row">
          {/* Book Cover */}
          <div className="relative aspect-[3/4] w-full shrink-0 md:w-64">
            <Image
              src={encodeURI(book.cover || "/placeholder.svg")}
              alt={`Portada de ${book.title}`}
              fill
              className="object-cover md:rounded-l-lg"
              sizes="(max-width: 768px) 100vw, 256px"
            />
          </div>

          {/* Book Details */}
          <div className="flex flex-1 flex-col gap-4 p-6">
            <DialogHeader className="gap-1 text-left">
              <div className="flex items-start justify-between gap-2">
                <Badge className="mb-1 w-fit bg-primary text-primary-foreground">
                  {book.genre}
                </Badge>
              </div>
              <DialogTitle className="font-serif text-2xl font-bold text-card-foreground">
                {book.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                por {book.author}
              </DialogDescription>
            </DialogHeader>

            {/* Rating */}
            <div className="flex items-center gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(book.rating)
                      ? "fill-accent text-accent"
                      : "fill-muted text-muted"
                  }`}
                />
              ))}
              <span className="ml-1 text-sm font-semibold text-card-foreground">
                {book.rating}
              </span>
            </div>

            {/* Description */}
            <p className="text-sm leading-relaxed text-muted-foreground">
              {book.description}
            </p>

            {/* Metadata Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 rounded-lg bg-muted/50 p-3">
                <Calendar className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Publicacion</p>
                  <p className="text-sm font-semibold text-card-foreground">{book.year}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-muted/50 p-3">
                <BookOpen className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Paginas</p>
                  <p className="text-sm font-semibold text-card-foreground">{book.pages}</p>
                </div>
              </div>
              <div className="col-span-2 flex items-center gap-2 rounded-lg bg-muted/50 p-3">
                <Globe className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Idioma</p>
                  <p className="text-sm font-semibold text-card-foreground">{book.language}</p>
                </div>
              </div>
            </div>

            {/* Download Button */}
            {book.pdfUrl && book.pdfUrl !== "#" ? (
              <Button
                size="lg"
                className="mt-2 w-full gap-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                asChild
              >
                <a
                  href={encodeURI(book.pdfUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                >
                  <Download className="h-4 w-4" />
                  Descargar PDF
                </a>
              </Button>
            ) : (
              <Button
                size="lg"
                className="mt-2 w-full gap-2 rounded-full"
                disabled
                variant="secondary"
              >
                <Download className="h-4 w-4" />
                Enlace no disponible
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
