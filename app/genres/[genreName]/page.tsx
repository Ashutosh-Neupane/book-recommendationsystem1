import { genres } from "@/lib/genres-data";
import BookCard from "@/components/book-card"; // Assuming your BookCard component is here
import { notFound } from "next/navigation";

interface GenrePageProps {
  params: Promise<{
    genreName: string;
  }>;
}

export default async function GenrePage({ params }: GenrePageProps) {
  const decodedGenreName = decodeURIComponent((await params).genreName);

  // Find the genre data
  const genre = genres.find((g) => g.name === decodedGenreName);

  // Handle 404 if genre is not found
  if (!genre) {
    return notFound();
  }

  // Sort books (e.g., by rating)
  const sortedBooks = [...genre.books].sort((a, b) => b.rating - a.rating);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Genre Header */}
        <h1 className="text-4xl font-extrabold mb-4 text-blue-400">
          {genre.name}
        </h1>
        <p className="text-xl text-gray-300 mb-12 font-medium">
          {genre.bookCount} {genre.bookCount === 1 ? "Book" : "Books"} found in
          this genre.
        </p>

        {/* Books Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {sortedBooks.map((book) => (
            // Use the existing BookCard component
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </div>
  );
}
