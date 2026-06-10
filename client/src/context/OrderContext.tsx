import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { CartItem, CheckoutFormData, Order } from "../types";
import { generateOrderId } from "../utils/format";

interface OrderContextValue {
  orders: Order[];
  placeOrder: (
    items: CartItem[],
    total: number,
    customer: CheckoutFormData
  ) => Order;
}

const OrderContext = createContext<OrderContextValue | null>(null);

export const OrderProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState<Order[]>(() => {
    const stored = localStorage.getItem("orders");
    return stored ? (JSON.parse(stored) as Order[]) : [];
  });

  const placeOrder = useCallback(
    (items: CartItem[], total: number, customer: CheckoutFormData): Order => {
      const order: Order = {
        id: generateOrderId(),
        items,
        total,
        status: "confirmed",
        createdAt: new Date().toISOString(),
        customerName: customer.name,
        customerEmail: customer.email,
      };
      setOrders((prev) => {
        const next = [order, ...prev];
        localStorage.setItem("orders", JSON.stringify(next));
        return next;
      });
      return order;
    },
    []
  );

  return (
    <OrderContext.Provider value={{ orders, placeOrder }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = (): OrderContextValue => {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrders must be used within OrderProvider");
  return ctx;
};
