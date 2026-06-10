import { getFreeBooks } from "../data/books";
import BookCard from "../components/BookCard";

const FreeBooks = () => {
  const freeBooks = getFreeBooks();

  return (
    <div className="max-w-screen-2xl mx-auto px-4 md:px-12 py-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold">Free Downloads</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-3 max-w-xl mx-auto">
          Download sample chapters instantly. Click Download on any book to get
          a free reading sample.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {freeBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default FreeBooks;
