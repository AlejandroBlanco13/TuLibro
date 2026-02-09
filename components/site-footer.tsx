import { BookOpen } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 md:flex-row md:justify-between md:px-6">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          <span className="font-serif text-sm font-semibold text-foreground">
            Biblioteca de Alejandria
          </span>
        </div>
        <p className="text-center text-xs text-muted-foreground">
          Todos los libros son de dominio publico o cuentan con licencia abierta.
          Comparte el conocimiento libremente.
        </p>
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Biblioteca de Alejandria · Por Alejandro Blanco
        </p>
      </div>
    </footer>
  )
}
