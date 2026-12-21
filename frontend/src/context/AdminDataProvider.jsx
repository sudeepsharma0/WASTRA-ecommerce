import { useState } from "react";
import { AdminDataContext } from "./AdminDataContext";
import {
  moderationProducts,
  sellerApplications,
} from "../data/adminModerationData";

// Keeps the sample sellers and products in memory so that the list and
// detail pages show the same status. Changes reset when the page refreshes.
export default function AdminDataProvider({ children }) {
  const [sellers, setSellers] = useState(sellerApplications);
  const [products, setProducts] = useState(moderationProducts);

  const updateSellerStatus = (id, status) =>
    setSellers((prev) => prev.map((s) => (s._id === id ? { ...s, status } : s)));

  const updateProductStatus = (id, status) =>
    setProducts((prev) => prev.map((p) => (p._id === id ? { ...p, status } : p)));

  return (
    <AdminDataContext.Provider
      value={{ sellers, products, updateSellerStatus, updateProductStatus }}
    >
      {children}
    </AdminDataContext.Provider>
  );
}
