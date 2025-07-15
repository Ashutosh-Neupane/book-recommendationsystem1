// app/HomePage.jsx
"use client";

import { useState, useEffect } from "react";
import { books } from "@/lib/books-data";
import BookCard from "@/components/book-card";
import Pagination from "@/components/pagination";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  EffectFade,
  Pagination as SwiperPagination,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Filter, SortAsc, Book, Flame } from "lucide-react"; // Import icons

const BOOKS_PER_PAGE = 20;

const heroSlides = [
  {
    title: "Discover Your Next Great Read",
    subtitle:
      "Explore thousands of books, read reviews, and build your personal library.",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
    buttonText: "Start Exploring",
    accentColor: "text-blue-700",
    priority: true,
  },
  {
    title: "Smart Book Recommendations",
    subtitle:
      "AI curates your next read based on your favorite genres, authors, and mood.",
    image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d",
    buttonText: "Get Personalized Picks",
    accentColor: "text-teal-700",
    priority: false,
  },
  {
    title: "Join Our Reading Galaxy",
    subtitle:
      "Share reviews, meet fellow readers, and track your journey across genres.",
    image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d",
    buttonText: "Join the Community",
    accentColor: "text-pink-700",
    priority: false,
  },
];

export default function HomePage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("title");
  const [filterGenre, setFilterGenre] = useState("all");
  const [filteredBooks, setFilteredBooks] = useState(books);

  const [isLoggedIn] = useState(false);
  const router = useRouter();

  const genres = Array.from(
    new Set(books.flatMap((book) => book.genre))
  ).sort();

  useEffect(() => {
    let filtered = [...books];

    if (filterGenre !== "all") {
      filtered = filtered.filter((book) => book.genre.includes(filterGenre));
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "title":
          return a.title.localeCompare(b.title);
        case "author":
          return a.author.localeCompare(b.author);
        case "rating":
          return b.rating - a.rating;
        case "year":
          return b.publishedYear - a.publishedYear;
        default:
          return 0;
      }
    });

    setFilteredBooks(filtered);
    setCurrentPage(1);
  }, [sortBy, filterGenre]);

  const totalPages = Math.ceil(filteredBooks.length / BOOKS_PER_PAGE);
  const startIndex = (currentPage - 1) * BOOKS_PER_PAGE;
  const endIndex = startIndex + BOOKS_PER_PAGE;
  const currentBooks = filteredBooks.slice(startIndex, endIndex);

  const handleHeroButtonClick = () => {
    if (isLoggedIn) {
      router.push("/dashboard");
    } else {
      router.push("/login");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-gray-100 font-sans">
      {/* Hero Section */}
      <Swiper
        modules={[SwiperPagination, Autoplay, EffectFade]}
        pagination={{ clickable: true }}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        className="w-full h-[480px] md:h-[600px] shadow-2xl"
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover brightness-[0.35] saturate-120"
                priority={slide.priority}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>

              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 md:px-12 text-center z-10">
                <h1 className="text-4xl md:text-7xl font-extrabold mb-4 leading-tight drop-shadow-2xl text-white">
                  {slide.title}
                </h1>
                <p className="max-w-3xl text-lg md:text-xl text-gray-300 mb-8 leading-relaxed drop-shadow-lg font-medium">
                  {slide.subtitle}
                </p>
                <Button
                  size="lg"
                  className={`bg-white ${slide.accentColor} hover:bg-gray-100 shadow-2xl transition-transform duration-300 hover:scale-110 rounded-full px-8 py-3 font-bold text-base md:text-lg`}
                  onClick={handleHeroButtonClick}
                >
                  {slide.buttonText}
                </Button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Filters and Books */}
      <section className="container mx-auto px-4 py-20 max-w-7xl">
        <div className="flex flex-col md:flex-row gap-8 items-center justify-between bg-gray-850 p-8 rounded-2xl shadow-xl border border-gray-700 mb-16">
          <div className="flex items-center gap-6 flex-wrap">
            {/* Filter by Genre Select */}
            <Select value={filterGenre} onValueChange={setFilterGenre}>
              <SelectTrigger className="w-56 bg-gray-900 text-gray-200 border  border-gray-600 hover:border-blue-500 transition-colors rounded-xl shadow-inner px-4 py-3">
                <Filter className="h-5 w-5 text-gray-400 mr-2" />
                <SelectValue
                  placeholder="Filter by genre"
                  className="font-medium"
                />
              </SelectTrigger>
              <SelectContent className="bg-gray-900 text-gray-100 border hover:text-gray-50 border-gray-700 rounded-lg shadow-2xl">
                <SelectItem
                  value="all"
                  className="hover:bg-gray-800 focus:bg-gray-800 transition-colors"
                >
                  All Genres
                </SelectItem>
                {genres.map((genre) => (
                  <SelectItem
                    key={genre}
                    value={genre}
                    className="hover:bg-gray-800 focus:bg-gray-800 transition-colors"
                  >
                    {genre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort By Select */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-56 bg-gray-900 text-gray-200 border border-gray-600 hover:border-blue-500 transition-colors rounded-xl shadow-inner px-4 py-3">
                <SortAsc className="h-5 w-5 text-gray-400 mr-2" />
                <SelectValue placeholder="Sort by" className="font-medium" />
              </SelectTrigger>
              <SelectContent className="bg-gray-900 text-gray-100 border border-gray-700 rounded-lg shadow-2xl">
                <SelectItem
                  value="title"
                  className="hover:bg-gray-800 focus:bg-gray-800 transition-colors"
                >
                  Title A-Z
                </SelectItem>
                <SelectItem
                  value="author"
                  className="hover:bg-gray-800 focus:bg-gray-800 transition-colors"
                >
                  Author A-Z
                </SelectItem>
                <SelectItem
                  value="rating"
                  className="hover:bg-gray-800 focus:bg-gray-800 transition-colors"
                >
                  Highest Rated
                </SelectItem>
                <SelectItem
                  value="year"
                  className="hover:bg-gray-800 focus:bg-gray-800 transition-colors"
                >
                  Newest First
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <p className="text-gray-400 font-medium text-sm md:text-base">
            Showing{" "}
            <span className="font-bold text-blue-400">{startIndex + 1}</span>–
            <span className="font-bold text-blue-400">
              {Math.min(endIndex, filteredBooks.length)}
            </span>{" "}
            of{" "}
            <span className="font-bold text-blue-400">
              {filteredBooks.length}
            </span>{" "}
            books
          </p>
        </div>

        {/* Book Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-10">
          {currentBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-16 flex justify-center">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>
    </div>
  );
}
