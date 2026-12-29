"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import type { Book } from "@/lib/books-data";
import { books } from "@/lib/books-data";
import BookCard from "@/components/book-card";

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.toLowerCase() || "";

  const filteredBooks = useMemo(() => {
    return books.filter((book: Book) => {
      const matchesTitle = book.title.toLowerCase().includes(query);
      const matchesAuthor = book.author.toLowerCase().includes(query);
      const matchesGenre = book.genre.some((g) =>
        g.toLowerCase().includes(query)
      );
      return matchesTitle || matchesAuthor || matchesGenre;
    });
  }, [query]);

  return (
    <div className="container mx-auto px-4 py-8 min-h-[95vh]  bg-gray-800">
      <h1 className="text-2xl font-bold text-white w-1/2  mx-auto mb-10">
        Search Results for: <span className="text-blue-500">{query}</span>
      </h1>

      {filteredBooks.length === 0 ? (
        <p className="text-gray-400">No books found matching your search.</p>
      ) : (
        <div className="grid grid-cols-2 max-w-7xl mx-auto sm:grid-cols-3 md:grid-cols-5 gap-6">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}

// useSearchParams needs a Suspense boundary, or the page cannot be built
export default function SearchPage() {
  return (
    <Suspense fallback={null}>
      <SearchResults />
    </Suspense>
  );
}
