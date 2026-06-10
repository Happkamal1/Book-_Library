import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useOrders } from "../context/OrderContext";
import { formatPrice } from "../utils/format";

const Orders = () => {
  const { orders } = useOrders();
  const [searchParams, setSearchParams] = useSearchParams();
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const placed = searchParams.get("placed");
    if (!placed) return;
    setToast(`Order ${placed} placed successfully!`);
    setSearchParams({}, { replace: true });
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [searchParams, setSearchParams]);

  if (orders.length === 0) {
    return (
      <div className="max-w-screen-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">No Orders Yet</h1>
        <p className="text-gray-500 mb-8">
          Your book orders will appear here after checkout.
        </p>
        <Link to="/paid-books" className="btn btn-primary">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-screen-2xl mx-auto px-4 md:px-12 py-8">
      {toast && (
        <div className="alert alert-success mb-6">
          <span>{toast}</span>
        </div>
      )}
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>
      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-base-200 dark:bg-slate-800 rounded-xl p-6"
          >
            <div className="flex flex-wrap justify-between gap-4 mb-4">
              <div>
                <p className="font-bold text-lg">{order.id}</p>
                <p className="text-sm opacity-70">
                  {new Date(order.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
              <div className="text-right">
                <span className="badge badge-success capitalize">
                  {order.status}
                </span>
                <p className="font-bold text-primary mt-1">
                  {formatPrice(order.total)}
                </p>
              </div>
            </div>
            <div className="divider my-2" />
            <div className="space-y-2">
              {order.items.map(({ book, quantity }) => (
                <div key={book.id} className="flex justify-between text-sm">
                  <span>
                    {book.title} × {quantity}
                  </span>
                  <span>{formatPrice(book.price * quantity)}</span>
                </div>
              ))}
            </div>
            <p className="text-sm opacity-70 mt-3">
              {order.customerName} — {order.customerEmail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
