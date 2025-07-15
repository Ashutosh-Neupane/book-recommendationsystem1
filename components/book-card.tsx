"use client";
import BookCoverImage from "./bookCoverImage";
import Link from "next/link";
import { Star, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Book } from "@/lib/books-data";
import { useState } from "react";

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  const [imgSrc, setImgSrc] = useState(book.coverImage || "/fallback.jpeg");

  return (
    <Card className="group w-60 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-xl overflow-hidden">
      <Link href={`/book/${book.id}`}>
        {/* Book Cover Image */}
        <div className="relative h-64 w-full overflow-hidden">
          <BookCoverImage title={book.title} size={200} />

          {/* Wishlist Heart - Top Left */}
          <div className="absolute top-2 left-2 bg-white/80 backdrop-blur-sm rounded-full p-1 cursor-pointer z-10">
            <Heart className="h-4 w-4 text-pink-500 group-hover:fill-pink-500 transition-colors" />
          </div>

          {/* Rating Badge - Top Right */}
          <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded-full text-xs flex items-center z-10">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
            {book.rating}
          </div>

          {/* Book Description - Inside the image overlay (Multi-line) */}
          <div
            className="absolute bottom-0 left-0 right-0 p-3 bg-black/70 text-white text-xs z-10 
                        opacity-0 transition-opacity duration-300 group-hover:opacity-100 
                        max-h-[5rem] overflow-hidden"
          >
            {/* The description text. We remove 'truncate' and 'whitespace-nowrap' */}
            <p className="line-clamp-3">{book.description}</p>
          </div>
        </div>

        {/* Text Content */}
        <CardContent className="px-4 py-3 space-y-1">
          <h3 className="font-semibold text-base truncate whitespace-nowrap overflow-hidden group-hover:text-blue-600 transition-colors">
            {book.title}
          </h3>
          <p className="text-gray-600 text-sm truncate whitespace-nowrap overflow-hidden">
            {book.author}
          </p>

          {/* Genre Badges */}
          <div className="flex flex-wrap gap-1">
            {book.genre.slice(0, 2).map((genre) => (
              <Badge key={genre} variant="secondary" className="text-[10px]">
                {genre}
              </Badge>
            ))}
          </div>

          {/* Meta Info */}
          <p className="text-[11px] text-gray-500">
            {book.publishedYear} • {book.pages} pages
          </p>
        </CardContent>
      </Link>
    </Card>
  );
}
