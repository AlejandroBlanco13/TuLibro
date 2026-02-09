"use client"

import { cn } from "@/lib/utils"

interface GenreFilterProps {
  genres: string[]
  activeGenre: string | null
  onGenreChange: (genre: string | null) => void
}

export function GenreFilter({ genres, activeGenre, onGenreChange }: GenreFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        onClick={() => onGenreChange(null)}
        className={cn(
          "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
          activeGenre === null
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
        )}
      >
        Todos
      </button>
      {genres.map((genre) => (
        <button
          key={genre}
          onClick={() => onGenreChange(genre === activeGenre ? null : genre)}
          className={cn(
            "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
            activeGenre === genre
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
          )}
        >
          {genre}
        </button>
      ))}
    </div>
  )
}
