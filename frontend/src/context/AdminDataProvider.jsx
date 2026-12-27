import { useState } from "react";
import { AdminDataContext } from "./AdminDataContext";
import {
  moderationProducts,
  sellerApplications,
} from "../data/adminModerationData";
import { sampleCategories } from "../data/categoriesData";
import { sampleInventory } from "../data/inventoryData";
import { sampleOrders } from "../data/ordersData";
import { sampleCustomers } from "../data/customersData";
import {
  initialAdminProfile,
  initialAdminSettings,
  sampleNotifications,
} from "../data/adminAccountData";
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
  const [customers, setCustomers] = useState(sampleCustomers);
  const [adminProfile, setAdminProfile] = useState(initialAdminProfile);
  const [notifications, setNotifications] = useState(sampleNotifications);
  const [adminSettings, setAdminSettings] = useState(initialAdminSettings);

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

  const addCustomer = (data) => {
    const joinedOn = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
    setCustomers((prev) => [
      {
        id: `C${String(Date.now()).slice(-6)}`,
        joinedOn,
        status: "Active",
        dateOfBirth: "",
        addresses: data.address
          ? [{ label: "Home", line: data.address, isDefault: true }]
          : [],
        ...data,
      },
      ...prev,
    ]);
  };

  const updateCustomer = (id, data) =>
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, ...data } : c)));

  const setCustomerStatus = (id, status) =>
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));

  const updateAdminProfile = (data) =>
    setAdminProfile((prev) => ({ ...prev, ...data }));

  const updateAdminSettings = (data) =>
    setAdminSettings((prev) => ({ ...prev, ...data }));

  const markNotificationRead = (id) =>
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));

  const markAllNotificationsRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  return (
    <AdminDataContext.Provider
      value={{
        sellers,
        products,
        categories,
        inventory,
        orders,
        customers,
        adminProfile,
        notifications,
        adminSettings,
        updateSellerStatus,
        updateProductStatus,
        addCategory,
        updateCategory,
        deleteCategory,
        updateStock,
        updateOrderStatus,
        addCustomer,
        updateCustomer,
        setCustomerStatus,
        updateAdminProfile,
        updateAdminSettings,
        markNotificationRead,
        markAllNotificationsRead,
      }}
    >
      {children}
    </AdminDataContext.Provider>
  );
}
