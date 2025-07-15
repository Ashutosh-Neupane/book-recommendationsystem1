"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface BookCoverImageProps {
  title: string;
  author?: string;
  size?: number; // width
}

export default function BookCoverImage({
  title,
  author,
  size = 200,
}: BookCoverImageProps) {
  const [imgUrl, setImgUrl] = useState<string | null>(null);

  useEffect(() => {
    const fetchCover = async () => {
      try {
        // 1. Google Books
        const googleRes = await fetch(
          `https://www.googleapis.com/books/v1/volumes?q=intitle:${encodeURIComponent(
            title
          )}${author ? `+inauthor:${encodeURIComponent(author)}` : ""}`
        );
        const googleData = await googleRes.json();
        const imageLinks = googleData?.items?.[0]?.volumeInfo?.imageLinks;

        if (imageLinks?.thumbnail) {
          let highResUrl = imageLinks.thumbnail.replace("http://", "https://");
          if (highResUrl.includes("zoom=1")) {
            highResUrl = highResUrl.replace("zoom=1", "zoom=3");
          }
          setImgUrl(highResUrl);
          return;
        }

        // 2. Open Library fallback
        const olRes = await fetch(
          `https://openlibrary.org/search.json?title=${encodeURIComponent(
            title
          )}${author ? `&author=${encodeURIComponent(author)}` : ""}`
        );
        const olData = await olRes.json();
        const coverId = olData?.docs?.[0]?.cover_i;

        if (coverId) {
          setImgUrl(`https://covers.openlibrary.org/b/id/${coverId}-L.jpg`);
        }
      } catch (err) {
        console.error("Book cover fetch failed:", err);
      }
    };

    fetchCover();
  }, [title, author]);

  const width = size;
  const height = size * 1.5;

  if (!imgUrl) {
    return (
      <div
        style={{
          width: "full",
          height,
          backgroundColor: "#1e293b",
          color: "#94a3b8",
          fontSize: 14,
          fontWeight: "bold",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 12,
          userSelect: "none",
          textAlign: "center",
        }}
      >
        No Cover
      </div>
    );
  }

  return (
    <Image
      src={imgUrl}
      alt={`Cover of ${title}`}
      fill
      className="rounded-lg object-cover shadow-lg"
    />
  );
}
