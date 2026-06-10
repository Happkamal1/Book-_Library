import { useMemo, useState } from "react";
import { books } from "../data/books";
import BookCard from "../components/BookCard";
import SearchBar from "../components/SearchBar";

const Books = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "free" | "paid">("all");

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return books.filter((b) => {
      const matchesSearch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.genre.toLowerCase().includes(q);
      const matchesFilter = filter === "all" || b.category === filter;
      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  return (
    <div className="max-w-screen-2xl mx-auto px-4 md:px-12 py-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold">All Books</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-3">
          Browse our full collection — download free or buy premium books.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-8">
        <SearchBar value={search} onChange={setSearch} />
        <div className="join">
          {(["all", "free", "paid"] as const).map((f) => (
            <button
              key={f}
              className={`join-item btn btn-sm ${filter === f ? "btn-primary" : "btn-outline"}`}
              onClick={() => setFilter(f)}
            >
              {f === "all" ? "All" : f === "free" ? "Free" : "Paid"}
            </button>
          ))}
        </div>
      </div>
      {filtered.length === 0 ? (
        <p className="text-center text-gray-500 py-20">No books found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Books;
