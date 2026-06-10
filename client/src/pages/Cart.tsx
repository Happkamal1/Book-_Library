import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";
import { formatPrice } from "../utils/format";
import type { CheckoutFormData } from "../types";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>();

  const onCheckout = (data: CheckoutFormData) => {
    if (items.length === 0) return;
    const order = placeOrder(items, total, data);
    clearCart();
    navigate(`/orders?placed=${order.id}`);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-screen-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-500 mb-8">
          Browse our shop and add books to order.
        </p>
        <Link to="/paid-books" className="btn btn-primary">
          Shop Books
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-screen-2xl mx-auto px-4 md:px-12 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ book, quantity }) => (
            <div
              key={book.id}
              className="flex gap-4 p-4 bg-base-200 dark:bg-slate-800 rounded-xl"
            >
              <img
                src={book.image}
                alt={book.title}
                className="w-20 h-28 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h3 className="font-semibold">{book.title}</h3>
                <p className="text-sm opacity-70">{book.author}</p>
                <p className="font-bold text-primary mt-1">
                  {formatPrice(book.price)}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    className="btn btn-xs btn-circle"
                    onClick={() => updateQuantity(book.id, quantity - 1)}
                    disabled={quantity <= 1}
                  >
                    −
                  </button>
                  <span className="w-8 text-center">{quantity}</span>
                  <button
                    className="btn btn-xs btn-circle"
                    onClick={() => updateQuantity(book.id, quantity + 1)}
                  >
                    +
                  </button>
                  <button
                    className="btn btn-xs btn-error btn-outline ml-4"
                    onClick={() => removeFromCart(book.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
              <p className="font-bold">
                {formatPrice(book.price * quantity)}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-base-200 dark:bg-slate-800 rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold mb-4">Place Order</h2>
          <div className="flex justify-between mb-6 text-lg">
            <span>Total</span>
            <span className="font-bold text-primary">{formatPrice(total)}</span>
          </div>
          <form className="space-y-3" onSubmit={handleSubmit(onCheckout)}>
            <input
              className="input input-bordered w-full"
              placeholder="Full name"
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && (
              <p className="text-error text-sm">{errors.name.message}</p>
            )}
            <input
              className="input input-bordered w-full"
              placeholder="Email"
              type="email"
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && (
              <p className="text-error text-sm">{errors.email.message}</p>
            )}
            <textarea
              className="textarea textarea-bordered w-full"
              placeholder="Delivery address"
              rows={3}
              {...register("address", { required: "Address is required" })}
            />
            {errors.address && (
              <p className="text-error text-sm">{errors.address.message}</p>
            )}
            <button type="submit" className="btn btn-primary w-full">
              Order Now
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Cart;
