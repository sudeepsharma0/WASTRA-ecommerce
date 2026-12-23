// A variant with this many items or fewer (but more than 0) counts as low stock.
export const LOW_STOCK_LIMIT = 10;

export function getStockStatus(stock) {
  if (stock <= 0) return "Out of Stock";
  if (stock <= LOW_STOCK_LIMIT) return "Low Stock";
  return "In Stock";
}
