export interface Book {
  id: number
  title: string
  author: string
  description: string
  coverImage: string
  rating: number
  publishedYear: number
  genre: string[]
  isbn: string
  pages: number
  language: string
}

export interface Review {
  id: number
  bookId: number
  userId: number
  username: string
  rating: number
  comment: string
  createdAt: string
}

// Generate 1000+ books with realistic data
export const generateBooks = (): Book[] => {
  const genres = [
    "Fiction",
    "Mystery",
    "Romance",
    "Science Fiction",
    "Fantasy",
    "Thriller",
    "Historical Fiction",
    "Biography",
    "Self-Help",
    "Business",
    "Psychology",
    "Philosophy",
    "Horror",
    "Adventure",
    "Young Adult",
    "Children",
    "Poetry",
    "Drama",
    "Comedy",
    "Crime",
  ]

  const authors = [
    "Stephen King",
    "J.K. Rowling",
    "George R.R. Martin",
    "Agatha Christie",
    "Dan Brown",
    "John Grisham",
    "Nicholas Sparks",
    "James Patterson",
    "Suzanne Collins",
    "Harper Lee",
    "F. Scott Fitzgerald",
    "Jane Austen",
    "Charles Dickens",
    "Mark Twain",
    "Ernest Hemingway",
    "Maya Angelou",
    "Toni Morrison",
    "Margaret Atwood",
    "Gillian Flynn",
    "Paula Hawkins",
    "Colleen Hoover",
    "Sarah J. Maas",
    "Cassandra Clare",
    "Rick Riordan",
    "John Green",
    "Rainbow Rowell",
    "Leigh Bardugo",
    "Victoria Aveyard",
    "Marie Lu",
    "Veronica Roth",
    "Stephanie Meyer",
    "E.L. James",
    "Jojo Moyes",
    "Liane Moriarty",
    "Kristin Hannah",
    "Delia Owens",
    "Taylor Jenkins Reid",
    "Sally Rooney",
    "Celeste Ng",
    "Brit Bennett",
  ]

  const titlePrefixes = [
    "The Secret of",
    "Mystery of",
    "Tales from",
    "Journey to",
    "The Last",
    "Beyond the",
    "Shadows of",
    "The Hidden",
    "Whispers in",
    "The Lost",
    "Dreams of",
    "The Forgotten",
    "Echoes of",
    "The Silent",
    "Memories of",
    "The Broken",
    "Secrets of",
    "The Dark",
    "Light in",
    "The Golden",
    "Fire and",
    "Blood of",
    "The Cursed",
    "Magic in",
    "The Enchanted",
  ]

  const titleSuffixes = [
    "Kingdom",
    "Forest",
    "Mountain",
    "Ocean",
    "Desert",
    "City",
    "Village",
    "Castle",
    "Tower",
    "Bridge",
    "River",
    "Valley",
    "Island",
    "Garden",
    "Library",
    "Museum",
    "Cathedral",
    "Palace",
    "Mansion",
    "Cottage",
    "Lighthouse",
    "Station",
    "Academy",
    "University",
    "Hospital",
    "Prison",
  ]

  const books: Book[] = []

  for (let i = 1; i <= 1000; i++) {
    const randomGenres = genres.sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 3) + 1)
    const title = `${titlePrefixes[Math.floor(Math.random() * titlePrefixes.length)]} ${titleSuffixes[Math.floor(Math.random() * titleSuffixes.length)]}`

    books.push({
      id: i,
      title: title,
      author: authors[Math.floor(Math.random() * authors.length)],
      description: `A captivating ${randomGenres[0].toLowerCase()} novel that takes readers on an unforgettable journey. This compelling story weaves together themes of love, loss, adventure, and discovery in a way that will keep you turning pages late into the night. With richly developed characters and a plot full of unexpected twists, this book has earned critical acclaim and a devoted following among readers worldwide.`,
      coverImage: `/placeholder.svg?height=400&width=300&text=Book+${i}`,
      rating: Math.round((Math.random() * 4 + 1) * 10) / 10,
      publishedYear: Math.floor(Math.random() * 50) + 1974,
      genre: randomGenres,
      isbn: `978-${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      pages: Math.floor(Math.random() * 800) + 100,
      language: "English",
    })
  }

  return books
}

export const books = generateBooks()

export const reviews: Review[] = [
  {
    id: 1,
    bookId: 1,
    userId: 1,
    username: "BookLover123",
    rating: 5,
    comment: "Absolutely incredible! This book kept me on the edge of my seat from start to finish.",
    createdAt: "2024-01-15",
  },
  {
    id: 2,
    bookId: 1,
    userId: 2,
    username: "ReadingAddict",
    rating: 4,
    comment: "Great story with well-developed characters. Highly recommend!",
    createdAt: "2024-01-20",
  },
]
