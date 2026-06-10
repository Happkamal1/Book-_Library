import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Book, CartItem } from "../types";

interface CartContextValue {
  items: CartItem[];
  addToCart: (book: Book) => void;
  removeFromCart: (bookId: string) => void;
  updateQuantity: (bookId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
  isInCart: (bookId: string) => boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem("cart");
    return stored ? (JSON.parse(stored) as CartItem[]) : [];
  });

  const persist = useCallback((next: CartItem[]) => {
    setItems(next);
    localStorage.setItem("cart", JSON.stringify(next));
  }, []);

  const addToCart = useCallback(
    (book: Book) => {
      if (book.category !== "paid") return;
      setItems((prev) => {
        const existing = prev.find((i) => i.book.id === book.id);
        const next = existing
          ? prev.map((i) =>
              i.book.id === book.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            )
          : [...prev, { book, quantity: 1 }];
        localStorage.setItem("cart", JSON.stringify(next));
        return next;
      });
    },
    []
  );

  const removeFromCart = useCallback((bookId: string) => {
    setItems((prev) => {
      const next = prev.filter((i) => i.book.id !== bookId);
      localStorage.setItem("cart", JSON.stringify(next));
      return next;
    });
  }, []);

  const updateQuantity = useCallback((bookId: string, quantity: number) => {
    if (quantity < 1) return;
    setItems((prev) => {
      const next = prev.map((i) =>
        i.book.id === bookId ? { ...i, quantity } : i
      );
      localStorage.setItem("cart", JSON.stringify(next));
      return next;
    });
  }, []);

  const clearCart = useCallback(() => persist([]), [persist]);

  const total = useMemo(
    () => items.reduce((sum, i) => sum + i.book.price * i.quantity, 0),
    [items]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const isInCart = useCallback(
    (bookId: string) => items.some((i) => i.book.id === bookId),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total,
        itemCount,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextValue => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
