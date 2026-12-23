import { useState } from "react";
import { AdminDataContext } from "./AdminDataContext";
import {
  moderationProducts,
  sellerApplications,
} from "../data/adminModerationData";
import { sampleCategories } from "../data/categoriesData";
import { sampleInventory } from "../data/inventoryData";

// Keeps the sample sellers, products, categories and inventory in memory so
// that every admin page shows the same data. Changes reset on page refresh.
export default function AdminDataProvider({ children }) {
  const [sellers, setSellers] = useState(sellerApplications);
  const [products, setProducts] = useState(moderationProducts);
  const [categories, setCategories] = useState(sampleCategories);
  const [inventory, setInventory] = useState(sampleInventory);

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

  return (
    <AdminDataContext.Provider
      value={{
        sellers,
        products,
        categories,
        inventory,
        updateSellerStatus,
        updateProductStatus,
        addCategory,
        updateCategory,
        deleteCategory,
        updateStock,
      }}
    >
      {children}
    </AdminDataContext.Provider>
  );
}
