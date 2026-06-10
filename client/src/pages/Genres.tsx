import { useState } from "react";
import { Link } from "react-router-dom";
import { books, genres } from "../data/books";
import BookCard from "../components/BookCard";

const Genres = () => {
  const [active, setActive] = useState<string>("all");

  const filtered =
    active === "all" ? books : books.filter((b) => b.genre === active);

  return (
    <div className="max-w-screen-2xl mx-auto px-4 md:px-12 py-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold">Browse by Genre</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-3">
          Filter books by your favorite genre.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        <button
          className={`btn btn-sm ${active === "all" ? "btn-primary" : "btn-outline"}`}
          onClick={() => setActive("all")}
        >
          All
        </button>
        {genres.map((genre) => (
          <button
            key={genre}
            className={`btn btn-sm ${active === genre ? "btn-primary" : "btn-outline"}`}
            onClick={() => setActive(genre)}
          >
            {genre}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="text-center py-12">
          No books in this genre.{" "}
          <Link to="/request" className="link link-primary">
            Request one
          </Link>
        </p>
      )}
    </div>
  );
};

export default Genres;
