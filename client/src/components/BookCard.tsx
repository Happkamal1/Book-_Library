import { Link } from "react-router-dom";
import type { Book } from "../types";
import { formatPrice } from "../utils/format";
import { downloadBookSample } from "../utils/download";
import { useCart } from "../context/CartContext";

interface BookCardProps {
  book: Book;
}

const BookCard = ({ book }: BookCardProps) => {
  const { addToCart, isInCart } = useCart();

  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 dark:bg-slate-800 dark:text-white">
      <figure className="h-56 overflow-hidden">
        <img
          src={book.image}
          alt={book.title}
          className="w-full h-full object-cover"
        />
      </figure>
      <div className="card-body p-5">
        <div className="flex items-start justify-between gap-2">
          <h2 className="card-title text-lg leading-tight">{book.title}</h2>
          {book.category === "free" && (
            <span className="badge badge-secondary shrink-0">FREE</span>
          )}
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          by {book.author}
        </p>
        <p className="text-sm line-clamp-2 text-gray-600 dark:text-gray-300">
          {book.description}
        </p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-lg font-bold text-primary">
            {formatPrice(book.price)}
          </span>
          <div className="flex items-center gap-1 text-amber-500 text-sm">
            <span>★</span>
            <span>{book.rating}</span>
          </div>
        </div>
        <div className="card-actions justify-between mt-3">
          <span className="badge badge-outline">{book.genre}</span>
          <div className="flex gap-2">
            <Link to={`/books/${book.id}`} className="btn btn-sm btn-ghost">
              Details
            </Link>
            {book.category === "free" ? (
              <button
                className="btn btn-sm btn-primary"
                onClick={() => downloadBookSample(book)}
              >
                Download
              </button>
            ) : (
              <button
                className="btn btn-sm btn-primary"
                onClick={() => addToCart(book)}
                disabled={isInCart(book.id)}
              >
                {isInCart(book.id) ? "In Cart" : "Buy"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
