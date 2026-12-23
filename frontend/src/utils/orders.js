export const ORDER_STATUSES = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

// Which statuses an order may move to next. Delivered and Cancelled are final.
export const NEXT_STATUSES = {
  Pending: ["Processing", "Cancelled"],
  Processing: ["Shipped", "Cancelled"],
  Shipped: ["Delivered"],
  Delivered: [],
  Cancelled: [],
};

export const PAYMENT_LABELS = {
  COD: "COD (Cash on Delivery)",
  eSewa: "eSewa",
  Khalti: "Khalti",
  Fonepay: "Fonepay",
};

export const orderSubtotal = (order) =>
  order.items.reduce((sum, item) => sum + item.price * item.qty, 0);

export const orderTotal = (order) =>
  orderSubtotal(order) + order.deliveryFee - order.discount;

// Example: "Dec 22, 2026 10:24 AM"
export function formatNow() {
  const d = new Date();
  const date = d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
  const time = d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  return `${date} ${time}`;
}
