export interface Book {
  id: string
  title: string
  author: string
  year: number
  genre: string
  cover: string
  description: string
  pages: number
  language: string
  rating: number
  pdfUrl: string
}

export const books: Book[] = [
  {
    id: "maravillosamente-imperfecto",
    title: "Maravillosamente imperfecto, escandalosamente feliz",
    author: "Walter Riso",
    year: 2014,
    genre: "Autoayuda",
    cover: "/Img/WalterRiso.jpeg",
    description:
      "Walter Riso invita a aceptar la imperfección como parte de la vida y a cultivar una felicidad auténtica. A través de la psicología y la filosofía práctica, explora cómo liberarse de la exigencia de ser perfectos y abrazar una existencia más plena y serena. Un libro para quien busca bienestar emocional sin máscaras.",
    pages: 224,
    language: "Espaniol",
    rating: 4.6,
    pdfUrl: "/pdfs/Maravillosamente imperfecto, escandalosamente feliz - Walter Riso libro (1).pdf",
  },
  {
    id: "cien-anios-soledad",
    title: "Cien Anios de Soledad",
    author: "Gabriel Garcia Marquez",
    year: 1967,
    genre: "Realismo Magico",
    cover: "/Img/Cien Anos de soleda.jpeg",
    description:
      "La obra maestra de Garcia Marquez narra la historia de la familia Buendia a lo largo de siete generaciones en el pueblo ficticio de Macondo. Una epopeya de amor, guerra, magia y soledad que encapsula la esencia de America Latina. Considerada una de las obras mas importantes de la literatura universal.",
    pages: 471,
    language: "Espaniol",
    rating: 4.9,
    pdfUrl: "/pdfs/100aniosdesoledad.pdf",
  },
  {
    id: "el-principito",
    title: "El Principito",
    author: "Antoine de Saint-Exupery",
    year: 1943,
    genre: "Fabula",
    cover: "/Img/El principito.jpeg",
    description:
      "Un piloto varado en el desierto del Sahara conoce a un pequenio principe que viene de un diminuto asteroide. A traves de sus conversaciones, el principito revela verdades profundas sobre la vida, el amor y la naturaleza humana. Un clasico atemporal que habla tanto a ninios como a adultos.",
    pages: 96,
    language: "Frances / Espaniol",
    rating: 4.8,
    pdfUrl: "/pdfs/el_principito_edincr.pdf",
  },
  {
    id: "don-quijote",
    title: "Don Quijote de la Mancha",
    author: "Miguel de Cervantes",
    year: 1605,
    genre: "Novela",
    cover: "/Img/Don quijote.jpeg",
    description:
      "La primera novela moderna de la historia sigue las aventuras del ingenioso hidalgo que, enloquecido por la lectura de libros de caballeria, decide convertirse en caballero andante. Acompaniado de su fiel escudero Sancho Panza, recorre los caminos de Espania en busca de justicia y gloria.",
    pages: 1072,
    language: "Espaniol",
    rating: 4.7,
    pdfUrl: "/pdfs/Miguel de Cervantes El Ingenioso Hidalgo Don Quijote de la Mancha.pdf",
  },
  {
    id: "1984",
    title: "1984",
    author: "George Orwell",
    year: 1949,
    genre: "Distopia",
    cover: "/Img/1984.jpeg",
    description:
      "En un futuro totalitario, Winston Smith trabaja para el Ministerio de la Verdad reescribiendo la historia. Cuando comienza a cuestionar al Partido y al omnipresente Gran Hermano, inicia un peligroso camino hacia la libertad. Una obra profetica sobre la vigilancia, la propaganda y el control social.",
    pages: 328,
    language: "Ingles / Espaniol",
    rating: 4.8,
    pdfUrl: "/pdfs/1984.pdf",
  },
  {
    id: "rayuela",
    title: "Rayuela",
    author: "Julio Cortazar",
    year: 1963,
    genre: "Novela Experimental",
    cover: "/Img/Rayuela.jpeg",
    description:
      "Una novela revolucionaria que puede leerse de multiples formas. Horacio Oliveira busca el sentido de la existencia entre Paris y Buenos Aires. Cortazar rompe con la estructura narrativa tradicional y invita al lector a ser complice en la construccion de la historia.",
    pages: 600,
    language: "Espaniol",
    rating: 4.6,
    pdfUrl: "/pdfs/Julio-Cortazar-Rayuela.pdf",
  },
  {
    id: "la-sombra-del-viento",
    title: "La Sombra del Viento",
    author: "Carlos Ruiz Zafon",
    year: 2001,
    genre: "Misterio",
    cover: "/Img/La sombra del viento.jpeg",
    description:
      "En la Barcelona de posguerra, el joven Daniel Sempere descubre un libro maldito que cambiara su vida. Una apasionante historia de misterio, amor y literatura ambientada en los oscuros rincones de la ciudad. Un homenaje al poder de los libros y la lectura.",
    pages: 565,
    language: "Espaniol",
    rating: 4.5,
    pdfUrl: "/pdfs/Ruiz-Zafon-Carlos-La-Sombra-Del-Viento_54Y.pdf",
  },
  {
    id: "el-alquimista",
    title: "El Alquimista",
    author: "Paulo Coelho",
    year: 1988,
    genre: "Aventura",
    cover: "/Img/El alquimista.jpeg",
    description:
      "Santiago, un joven pastor andaluz, emprende un viaje hasta las piramides de Egipto en busca de un tesoro soiado. A lo largo del camino, descubre que el verdadero tesoro se encuentra en el viaje mismo. Una parabola sobre seguir los suenios y escuchar al corazon.",
    pages: 208,
    language: "Portugues / Espaniol",
    rating: 4.4,
    pdfUrl: "/pdfs/el_alquimista_de_coelho (1).pdf",
  },
  {
    id: "cronica-muerte-anunciada",
    title: "Cronica de una Muerte Anunciada",
    author: "Gabriel Garcia Marquez",
    year: 1981,
    genre: "Novela Corta",
    cover: "/Img/Cronica de una muerte anunciada.jpeg",
    description:
      "Basada en hechos reales, esta novela reconstruye las horas previas al asesinato de Santiago Nasar. Todo el pueblo sabe que va a morir, pero nadie logra evitarlo. Una obra maestra de la tension narrativa que explora el honor, la fatalidad y la culpa colectiva.",
    pages: 120,
    language: "Espaniol",
    rating: 4.7,
    pdfUrl: "/pdfs/Cronica_de_una_Muerte_Anunciada-Gabriel_Garcia_Marquez.pdf",
  },
  {
    id: "el-si-de-las-ninas",
    title: "El si de las ninas",
    author: "Leandro Fernandez de Moratin",
    year: 1806,
    genre: "Teatro",
    cover: "/Img/El si de las nina.jpeg",
    description:
      "Comedia neoclasica que critica los matrimonios de conveniencia y defiende el derecho de los jovenes a elegir con quien casarse. Don Diego y don Carlos, sin saberlo, pretenden a la misma mujer: la joven Dona Francisca. Una obra fundamental del teatro espanol del siglo XIX.",
    pages: 96,
    language: "Espaniol",
    rating: 4.5,
    pdfUrl: "/pdfs/El_sí_de_las_niñas (1).pdf",
  },
  {
    id: "libro-de-suenos",
    title: "Libro de suenos",
    author: "Jorge Luis Borges",
    year: 1976,
    genre: "Antologia",
    cover: "/Img/Libro de los suenos.jpg",
    description:
      "Antologia de textos sobre el sueno compilada por Borges para la coleccion La Biblioteca de Babel. Incluye fragmentos literarios, relatos y reflexiones sobre el mundo onirico de diversas epocas y culturas. Una lectura fantastica que explora los limites entre vigilia y sueno.",
    pages: 200,
    language: "Espaniol",
    rating: 4.7,
    pdfUrl: "/pdfs/Libro de los Suenos pdf.pdf",
  },
  {
    id: "el-sutil-arte",
    title: "El sutil arte de que (casi todo) te importe una mierda",
    author: "Mark Manson",
    year: 2016,
    genre: "Autoayuda",
    cover: "/Img/El sutil arte de que todo te importe una mierda.jpeg",
    description:
      "Un enfoque rompedor para alcanzar la felicidad y el exito. Mark Manson cuestiona la cultura del pensamiento positivo y propone aceptar lo que importa de verdad, asumir limitaciones y elegir en que vale la pena invertir energia. Un bestseller de desarrollo personal con humor y honestidad.",
    pages: 224,
    language: "Espaniol",
    rating: 4.5,
    pdfUrl: "/pdfs/El sutil arte de que te importe un carajo.pdf",
  },
  {
    id: "los-cuatro-acuerdos",
    title: "Los Cuatro Acuerdos",
    author: "Dr. Miguel Ruiz",
    year: 1997,
    genre: "Autoayuda",
    cover: "/Img/Los cuatro acuerdos.jpeg",
    description:
      "Un libro de sabiduria tolteca que propone cuatro principios para liberarse de creencias limitantes y vivir con libertad y paz. Los acuerdos son: ser impecable con las palabras, no tomarte nada personal, no hacer suposiciones y dar siempre lo mejor de ti. Un clasico del crecimiento personal.",
    pages: 160,
    language: "Espaniol",
    rating: 4.7,
    pdfUrl: "/pdfs/Los Cuatro Acuerdos.pdf",
  },
  {
    id: "noches-blancas",
    title: "Noches Blancas",
    author: "Fiodor Dostoievski",
    year: 1848,
    genre: "Novela Corta",
    cover: "/Img/Noches blancas.jpeg",
    description:
      "Un joven sonador conoce en las noches blancas de San Petersburgo a una muchacha que espera a su amado. En cuatro noches de conversaciones y paseos nace una conexion tierna y melancolica. Una de las obras mas poeticas de Dostoievski, entre el romanticismo y la introspeccion psicologica.",
    pages: 96,
    language: "Espaniol",
    rating: 4.6,
    pdfUrl: "/pdfs/Fedor Dostoiewski - Noches Blancas.pdf",
  },
  {
    id: "frankenstein",
    title: "Frankenstein o el moderno Prometeo",
    author: "Mary Shelley",
    year: 1818,
    genre: "Terror",
    cover: "/Img/Frankeinsten.jpeg",
    description:
      "Victor Frankenstein crea una criatura a partir de restos humanos y la abandona. El monstruo, rechazado por la sociedad, reclama compania y venganza. Una novela fundacional de la ciencia ficcion y el terror gotico que explora la responsabilidad del creador, la soledad y la naturaleza humana.",
    pages: 280,
    language: "Espaniol",
    rating: 4.7,
    pdfUrl: "/pdfs/Frankenstein o el moderno Prometeo-libro.pdf",
  },
  {
    id: "la-supraconciencia-existe",
    title: "La supraconciencia existe. Vida despues de la vida",
    author: "Dr. Manuel Sans Segarra",
    year: 2018,
    genre: "Espiritualidad",
    cover: "/Img/SaenSegarra.jpeg",
    description:
      "Con la colaboracion de Juan Carlos Cebrian y prologo del Dr. Mario Alonso Puig. El autor explora la supraconciencia y la realidad existencial mas alla de la vida. Una reflexion sobre consciencia, trascendencia y lo que puede existir despues de la muerte, desde una perspectiva que une experiencia personal y reflexion.",
    pages: 256,
    language: "Espaniol",
    rating: 4.5,
    pdfUrl: "/pdfs/La-supraconciencia-nuestra-realidad-existencial-por-Manuel-Sans-Segarra.pdf",
  },
]

export const genres = [...new Set(books.map((book) => book.genre))]
