import { getPaidBooks } from "../data/books";
import BookCard from "../components/BookCard";

const PaidBooks = () => {
  const paidBooks = getPaidBooks();

  return (
    <div className="max-w-screen-2xl mx-auto px-4 md:px-12 py-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold">Shop Premium Books</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-3 max-w-xl mx-auto">
          Add books to your cart, checkout, and order physical copies delivered
          to your door.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {paidBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default PaidBooks;
