export const formatPrice = (price: number): string =>
  price === 0 ? "Free" : `$${price.toFixed(2)}`;

export const generateOrderId = (): string =>
  `ORD-${Date.now().toString(36).toUpperCase()}`;
