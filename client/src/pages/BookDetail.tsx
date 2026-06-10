import { Link, useParams } from "react-router-dom";
import { getBookById } from "../data/books";
import { formatPrice } from "../utils/format";
import { downloadBookSample } from "../utils/download";
import { useCart } from "../context/CartContext";

const BookDetail = () => {
  const { id } = useParams<{ id: string }>();
  const book = id ? getBookById(id) : undefined;
  const { addToCart, isInCart } = useCart();

  if (!book) {
    return (
      <div className="max-w-screen-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Book not found</h1>
        <Link to="/books" className="btn btn-primary">
          Back to Books
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-screen-2xl mx-auto px-4 md:px-12 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="flex justify-center">
          <img
            src={book.image}
            alt={book.title}
            className="rounded-2xl shadow-2xl max-h-[500px] object-cover w-full max-w-md"
          />
        </div>
        <div className="space-y-6">
          <div>
            {book.category === "free" && (
              <span className="badge badge-secondary mb-3">FREE</span>
            )}
            <h1 className="text-3xl md:text-4xl font-bold">{book.title}</h1>
            <p className="text-lg text-gray-500 dark:text-gray-400 mt-2">
              by {book.author}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="badge badge-outline">{book.genre}</span>
            <span className="badge badge-outline">{book.pages} pages</span>
            <span className="badge badge-outline text-amber-500">
              ★ {book.rating}
            </span>
          </div>
          <p className="text-3xl font-bold text-primary">
            {formatPrice(book.price)}
          </p>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            {book.description}
          </p>
          <div className="bg-base-200 dark:bg-slate-800 rounded-xl p-5">
            <h3 className="font-semibold mb-2">Sample Chapter Preview</h3>
            <p className="text-sm italic opacity-80 line-clamp-4">
              {book.sampleChapter}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {book.category === "free" ? (
              <button
                className="btn btn-primary btn-lg"
                onClick={() => downloadBookSample(book)}
              >
                Download Sample
              </button>
            ) : (
              <>
                <button
                  className="btn btn-primary btn-lg"
                  onClick={() => addToCart(book)}
                  disabled={isInCart(book.id)}
                >
                  {isInCart(book.id) ? "Added to Cart" : "Buy — Add to Cart"}
                </button>
                <Link to="/cart" className="btn btn-outline btn-lg">
                  View Cart
                </Link>
              </>
            )}
            <Link to="/books" className="btn btn-ghost btn-lg">
              ← Back
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
