// Sample admin account and notifications (Phase 1 demo only).
export const initialAdminProfile = {
  name: "Admin User",
  email: "admin@wastra.com",
  phone: "9812345678",
  role: "Administrator",
};

export const initialAdminSettings = {
  profileVisible: true,
  emailNotifications: true,
  storeName: "WASTRA",
  currency: "NPR",
  language: "English",
};

export const sampleNotifications = [
  { id: "n1", type: "order", title: "New order received", message: "Order #ORD1025 was placed by Zayn Malik.", time: "10:24 AM", read: false, to: "/admin/orders/ORD1025" },
  { id: "n2", type: "stock", title: "Product stock is low", message: "Black T-shirt (TS-002) only 5 left.", time: "09:15 AM", read: false, to: "/admin/inventory/TS-002" },
  { id: "n3", type: "customer", title: "New customer registered", message: "Daisy Karki just signed up.", time: "Yesterday", read: false, to: "/admin/customers/C1025" },
  { id: "n4", type: "payment", title: "Payment confirmed", message: "Order #ORD1021 was paid with eSewa.", time: "Yesterday", read: false, to: "/admin/orders/ORD1021" },
  { id: "n5", type: "order", title: "Order delivered", message: "Order #ORD1023 was delivered.", time: "Dec 20", read: true, to: "/admin/orders/ORD1023" },
  { id: "n6", type: "stock", title: "Product out of stock", message: "Slim Fit Jeans (JN-003) is out of stock.", time: "Dec 19", read: true, to: "/admin/inventory/JN-003" },
  { id: "n7", type: "payment", title: "Payment confirmed", message: "Order #ORD1024 was paid with eSewa.", time: "Dec 19", read: true, to: "/admin/orders/ORD1024" },
  { id: "n8", type: "customer", title: "Customer account blocked", message: "Anita Rai was blocked.", time: "Dec 15", read: true, to: "/admin/customers/C1026" },
];
