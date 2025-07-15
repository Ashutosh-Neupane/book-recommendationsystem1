"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import BookCoverImage from "@/components/bookCoverImage";
import { Star, Heart, BookOpen, Calendar, Globe, Hash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { books, reviews, type Book, type Review } from "@/lib/books-data";
import { getCurrentUser, type User } from "@/lib/auth";

export default function BookDetailPage() {
  const params = useParams();
  const bookId = Number.parseInt(params.id as string);
  const [book, setBook] = useState<Book | null>(null);
  const [bookReviews, setBookReviews] = useState<Review[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [newReview, setNewReview] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [showLoginAlert, setShowLoginAlert] = useState(false);

  useEffect(() => {
    const foundBook = books.find((b) => b.id === bookId);
    setBook(foundBook || null);
    setBookReviews(reviews.filter((r) => r.bookId === bookId));
    setUser(getCurrentUser());
  }, [bookId]);

  const handleAddToWishlist = () => {
    if (!user) {
      setShowLoginAlert(true);
      return;
    }
    // Add to wishlist logic here
    alert("Added to wishlist!");
  };

  const handleMarkAsRead = () => {
    if (!user) {
      setShowLoginAlert(true);
      return;
    }
    // Mark as read logic here
    alert("Marked as read!");
  };

  const handleSubmitReview = () => {
    if (!user) {
      setShowLoginAlert(true);
      return;
    }

    if (!newReview.trim()) {
      alert("Please write a review");
      return;
    }

    const review: Review = {
      id: bookReviews.length + 1,
      bookId: bookId,
      userId: user.id,
      username: user.username,
      rating: newRating,
      comment: newReview,
      createdAt: new Date().toISOString().split("T")[0],
    };

    setBookReviews([...bookReviews, review]);
    setNewReview("");
    setNewRating(5);
  };

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-xl">Book not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {showLoginAlert && (
          <Alert className="mb-6">
            <AlertDescription>
              Please{" "}
              <a href="/login" className="text-blue-600 underline">
                login
              </a>{" "}
              to access this feature.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Book Cover and Actions */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="aspect-[3/4] relative mb-6">
                  <BookCoverImage title={book.title} size={200} />
                </div>

                <div className="space-y-3">
                  <Button onClick={handleMarkAsRead} className="w-full">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Mark as Read
                  </Button>
                  <Button
                    onClick={handleAddToWishlist}
                    variant="outline"
                    className="w-full bg-transparent"
                  >
                    <Heart className="mr-2 h-4 w-4" />
                    Add to Wishlist
                  </Button>
                </div>

                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center">
                    <Calendar className="mr-2 h-4 w-4 text-gray-500" />
                    Published: {book.publishedYear}
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="mr-2 h-4 w-4 text-gray-500" />
                    Pages: {book.pages}
                  </div>
                  <div className="flex items-center">
                    <Globe className="mr-2 h-4 w-4 text-gray-500" />
                    Language: {book.language}
                  </div>
                  <div className="flex items-center">
                    <Hash className="mr-2 h-4 w-4 text-gray-500" />
                    ISBN: {book.isbn}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Book Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardContent className="p-6">
                <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
                <p className="text-xl text-gray-600 mb-4">by {book.author}</p>

                <div className="flex items-center mb-4">
                  <div className="flex items-center mr-4">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400 mr-1" />
                    <span className="text-lg font-semibold">{book.rating}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {book.genre.map((genre) => (
                      <Badge key={genre} variant="secondary">
                        {genre}
                      </Badge>
                    ))}
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed">
                  {book.description}
                </p>
              </CardContent>
            </Card>

            {/* Reviews Section */}
            <Card>
              <CardHeader>
                <CardTitle>Reviews ({bookReviews.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Add Review Form */}
                <div className="border-b pb-6">
                  <h3 className="text-lg font-semibold mb-4">Write a Review</h3>
                  {user ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Rating
                        </label>
                        <div className="flex space-x-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              onClick={() => setNewRating(star)}
                              className="focus:outline-none"
                            >
                              <Star
                                className={`h-6 w-6 ${
                                  star <= newRating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Review
                        </label>
                        <Textarea
                          value={newReview}
                          onChange={(e) => setNewReview(e.target.value)}
                          placeholder="Share your thoughts about this book..."
                          rows={4}
                        />
                      </div>
                      <Button onClick={handleSubmitReview}>
                        Submit Review
                      </Button>
                    </div>
                  ) : (
                    <Alert>
                      <AlertDescription>
                        Please{" "}
                        <a href="/login" className="text-blue-600 underline">
                          login
                        </a>{" "}
                        to write a review.
                      </AlertDescription>
                    </Alert>
                  )}
                </div>

                {/* Reviews List */}
                <div className="space-y-4">
                  {bookReviews.map((review) => (
                    <div
                      key={review.id}
                      className="border-b pb-4 last:border-b-0"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <span className="font-semibold mr-2">
                            {review.username}
                          </span>
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${
                                  star <= review.rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">
                          {review.createdAt}
                        </span>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
