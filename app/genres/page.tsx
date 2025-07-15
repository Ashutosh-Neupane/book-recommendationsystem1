import { genres } from "@/lib/genres-data";
import Link from "next/link";
import { Badge } from "@/components/ui/badge"; // Assuming your Badge component is available

// A component for a genre card (Simple, clean TMDB style)
const GenreCard = ({ genre }: { genre: typeof genres[0] }) => {
  // We encode the genre name to handle spaces in the URL
  const normalizedGenreName = encodeURIComponent(genre.name);

  return (
    <Link href={`/genres/${normalizedGenreName}`}>
      <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors duration-200 shadow-lg hover:shadow-xl">
        <h2 className="text-2xl font-bold mb-3 text-blue-400">{genre.name}</h2>
        <p className="text-gray-400 text-sm">
          {genre.bookCount} {genre.bookCount === 1 ? "Book" : "Books"} available
        </p>
        
        {/* Simple visual indicator (optional) */}
        <Badge className="mt-4 bg-gray-600 hover:bg-gray-500 text-xs">
          Explore
        </Badge>
      </div>
    </Link>
  );
};

export default function GenresPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8 text-blue-400">Browse by Genre</h1>
        
        <p className="text-lg text-gray-300 mb-12">
          Discover books categorized by popular genres.
        </p>

        {/* Genre Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {genres.map((genre) => (
            <GenreCard key={genre.name} genre={genre} />
          ))}
        </div>
      </div>
    </div>
  );
}