import { books, Book } from "@/lib/books-data"; // Assuming your existing data file is here

export interface Genre {
  name: string;
  bookCount: number;
  books: Book[];
}

// Function to process the books data and extract unique genres
export const getGenres = (): Genre[] => {
  const genreMap = new Map<string, Book[]>();

  books.forEach(book => {
    // A book can have multiple genres
    book.genre.forEach(genreName => {
      if (!genreMap.has(genreName)) {
        genreMap.set(genreName, []);
      }
      genreMap.get(genreName)!.push(book);
    });
  });

  // Convert the map into an array of Genre objects
  const genres: Genre[] = Array.from(genreMap.keys()).map(genreName => {
    const booksInGenre = genreMap.get(genreName)!;
    return {
      name: genreName,
      bookCount: booksInGenre.length,
      books: booksInGenre,
    };
  });

  // Sort genres alphabetically
  return genres.sort((a, b) => a.name.localeCompare(b.name));
};

export const genres = getGenres();