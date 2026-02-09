import { BookOpen, Download, Star } from "lucide-react"

const stats = [
  { icon: BookOpen, label: "Libros disponibles", value: "8+" },
  { icon: Download, label: "Descargas totales", value: "12K" },
  { icon: Star, label: "Calificacion promedio", value: "4.7" },
]

export function StatsBar() {
  return (
    <section className="border-b border-border/50 bg-card/50">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 md:grid-cols-3 md:px-6">
        {stats.map((stat) => (
          <div key={stat.label} className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <stat.icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
