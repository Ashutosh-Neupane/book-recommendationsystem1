import { authors } from "@/lib/authors-data";
import Link from "next/link";
import AuthorImage from "@/components/AuthorImage";


// A component for a nice looking Author Card (TMDB-style)
const AuthorCard = ({ author }: { author: (typeof authors)[0] }) => {
  const normalizedAuthorName = encodeURIComponent(author.name);

  return (
    <Link href={`/authors/${normalizedAuthorName}`} className="block">
      <div className="relative overflow-hidden rounded-xl bg-gray-800 transition-all duration-300 hover:shadow-2xl hover:scale-105">
        <div className="relative h-64 w-full rounded-t-xl overflow-hidden bg-gray-700">
          {/* Dynamic Author Image */}
          <AuthorImage authorName={author.name} size={256} />
        </div>

        {/* Author Details Overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-4 flex flex-col justify-end text-white rounded-b-xl">
          <h2 className="text-xl font-bold truncate">{author.name}</h2>
          <p className="text-sm text-gray-400">
            {author.bookCount} {author.bookCount === 1 ? "Book" : "Books"}
          </p>
        </div>
      </div>
    </Link>
  );
};
export default function AuthorsPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8 text-blue-400">
          Our Authors
        </h1>

        <p className="text-lg text-gray-300 mb-12">
          Explore a list of all the brilliant minds behind our collection of
          books.
        </p>

        {/* Author Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {authors.map((author) => (
            <AuthorCard key={author.name} author={author} />
          ))}
        </div>
      </div>
    </div>
  );
}
