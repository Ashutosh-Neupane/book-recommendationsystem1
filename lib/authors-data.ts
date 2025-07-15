import { books, Book } from "@/lib/books-data"; // Assuming your existing data file is at this path

export interface Author {
  name: string;
  bio: string;
  // In a real application, you would have a placeholder for an author image.
  // We'll use a generic placeholder here.
  image: string;
  bookCount: number;
  // A utility field to store the books written by this author
  books: Book[];
}

// Function to process the books data and extract unique authors
export const getAuthors = (): Author[] => {
  const authorMap = new Map<string, { books: Book[]; count: number }>();

  books.forEach((book) => {
    const authorName = book.author;
    if (!authorMap.has(authorName)) {
      authorMap.set(authorName, { books: [], count: 0 });
    }
    const authorData = authorMap.get(authorName);
    authorData?.books.push(book);
    authorData!.count += 1;
  });

  // Convert the map into an array of Author objects
  const authors: Author[] = Array.from(authorMap.keys()).map((authorName) => {
    const data = authorMap.get(authorName)!;

    // We'll generate a simple placeholder bio and image.
    // In a real application, you would likely fetch these from a database or API.
    let bio = `A highly acclaimed author known for their contributions to ${
      data.books[0].genre[0]
    } and ${
      data.books[0].genre[data.books[0].genre.length - 1]
    }. With a unique narrative voice, they have captivated readers worldwide.`;

    // Simple way to ensure the bio looks slightly different
    if (data.books.length > 50) {
      bio += ` Their extensive bibliography includes over ${data.books.length} published works.`;
    }

    // Simple placeholder image based on the author's name (e.g., using a service or local image)
    const normalizedAuthorName = authorName.replace(/\s+/g, "-").toLowerCase();
    const image = `https://i.pravatar.cc/150?u=${normalizedAuthorName}`;

    return {
      name: authorName,
      bio: bio,
      image: image,
      bookCount: data.count,
      books: data.books,
    };
  });

  // Sort authors alphabetically
  return authors.sort((a, b) => a.name.localeCompare(b.name));
};

export const authors = getAuthors();
