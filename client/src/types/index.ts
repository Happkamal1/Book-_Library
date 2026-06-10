export type BookCategory = "free" | "paid";

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  category: BookCategory;
  genre: string;
  rating: number;
  pages: number;
  image: string;
  sampleChapter: string;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export type OrderStatus = "pending" | "confirmed" | "delivered";

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  customerName: string;
  customerEmail: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface SignupFormData {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface CheckoutFormData {
  name: string;
  email: string;
  address: string;
}
