import { useState } from "react";
import { AdminDataContext } from "./AdminDataContext";
import {
  moderationProducts,
  sellerApplications,
} from "../data/adminModerationData";
import { sampleCategories } from "../data/categoriesData";
import { sampleInventory } from "../data/inventoryData";
import { sampleOrders } from "../data/ordersData";
import { formatNow } from "../utils/orders";

const STEP_BY_STATUS = {
  Processing: "confirmed",
  Shipped: "shipping",
  Delivered: "delivered",
  Cancelled: "cancelled",
};

// Keeps the sample admin data in memory so every admin page shows the same
// information. Changes reset when the page refreshes (Phase 1 demo).
export default function AdminDataProvider({ children }) {
  const [sellers, setSellers] = useState(sellerApplications);
  const [products, setProducts] = useState(moderationProducts);
  const [categories, setCategories] = useState(sampleCategories);
  const [inventory, setInventory] = useState(sampleInventory);
  const [orders, setOrders] = useState(sampleOrders);

  const updateSellerStatus = (id, status) =>
    setSellers((prev) => prev.map((s) => (s._id === id ? { ...s, status } : s)));

  const updateProductStatus = (id, status) =>
    setProducts((prev) => prev.map((p) => (p._id === id ? { ...p, status } : p)));

  const addCategory = (data) =>
    setCategories((prev) => [
      ...prev,
      { _id: `cat${Date.now()}`, productCount: 0, ...data },
    ]);

  const updateCategory = (id, data) =>
    setCategories((prev) => prev.map((c) => (c._id === id ? { ...c, ...data } : c)));

  const deleteCategory = (id) =>
    setCategories((prev) => prev.filter((c) => c._id !== id));

  const updateStock = (sku, stock) =>
    setInventory((prev) => prev.map((i) => (i.sku === sku ? { ...i, stock } : i)));

  const updateOrderStatus = (id, status, { trackingId = "", note = "" } = {}) => {
    const time = formatNow();
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== id) return order;
        const event = {
          by: "Admin",
          event: `Status changed to ${status}`,
          note,
          time,
          step: STEP_BY_STATUS[status],
        };
        const paidOnDelivery =
          status === "Delivered" && order.payment.method === "COD";
        return {
          ...order,
          status,
          trackingId: trackingId || order.trackingId,
          payment: paidOnDelivery
            ? { ...order.payment, status: "Paid" }
            : order.payment,
          history: [...order.history, event],
        };
      })
    );
  };

  return (
    <AdminDataContext.Provider
      value={{
        sellers,
        products,
        categories,
        inventory,
        orders,
        updateSellerStatus,
        updateProductStatus,
        addCategory,
        updateCategory,
        deleteCategory,
        updateStock,
        updateOrderStatus,
      }}
    >
      {children}
    </AdminDataContext.Provider>
  );
}
