// Sample data for the admin dashboard (Phase 1 demo only).

export const dashboardStats = [
  { id: "orders", label: "Total Orders", value: 1243 },
  { id: "revenue", label: "Total Revenue", value: 865000, currency: true },
  { id: "customers", label: "Total Customers", value: 1042 },
  { id: "products", label: "Total Products", value: 1123 },
];

export const salesByMonth = [
  { month: "Jan", sales: 8000 },
  { month: "Feb", sales: 10000 },
  { month: "Mar", sales: 25000 },
  { month: "Apr", sales: 36000 },
  { month: "May", sales: 52000 },
  { month: "Jun", sales: 30000 },
  { month: "Jul", sales: 8000 },
  { month: "Aug", sales: 15000 },
  { month: "Sep", sales: 30000 },
  { month: "Oct", sales: 52000 },
  { month: "Nov", sales: 70000 },
  { month: "Dec", sales: 95000 },
];

export const recentOrders = [
  { id: "#ORD-1001", customer: "Priya Karki", amount: 2450, status: "Delivered" },
  { id: "#ORD-1002", customer: "Ram KC", amount: 1890, status: "Processing" },
  { id: "#ORD-1003", customer: "Sneha KC", amount: 1250, status: "Shipped" },
  { id: "#ORD-1004", customer: "Arjun Singh", amount: 2500, status: "Delivered" },
  { id: "#ORD-1005", customer: "Kavya Sha", amount: 1200, status: "Pending" },
];

export const lowStockProducts = [
  { name: "White Tee", sku: "WST-001", stock: 5 },
  { name: "Jacket", sku: "WST-102", stock: 8 },
  { name: "Mini Skirt", sku: "WST-221", stock: 4 },
  { name: "Shirt", sku: "WST-310", stock: 6 },
  { name: "Pants", sku: "WST-410", stock: 7 },
];
