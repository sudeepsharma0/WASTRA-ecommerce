
import { Routes, Route } from "react-router-dom";

import MainLayout from "./components/common/MainLayout";
import HomePage from "./pages/HomePage";
import WishlistPage from "./pages/WishlistPage";
import Placeholder from "./pages/Placeholder";

const page = (title) => <Placeholder title={title} />;

export default function App() {
  return (
    <Routes>
      {/* Shared Header and Footer */}
      <Route element={<MainLayout />}>
        {/* Your completed pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/wishlist" element={<WishlistPage />} />

        {/* Other team pages - temporary placeholders */}
        <Route path="/products" element={page("Product Listing")} />
        <Route path="/products/:id" element={page("Product Details")} />
        <Route path="/cart" element={page("Cart")} />
        <Route path="/checkout" element={page("Checkout")} />
        <Route path="/orders/:id" element={page("Order Tracking")} />
        <Route path="/login" element={page("Login")} />
        <Route path="/register" element={page("Register")} />
        <Route path="/forgot-password" element={page("Forgot Password")} />
        <Route path="/account/profile" element={page("Profile")} />
        <Route path="/account/settings" element={page("Settings")} />
        <Route path="/account/addresses" element={page("Addresses")} />
        <Route path="/seller/apply" element={page("Become a Seller")} />
        <Route path="/seller/dashboard" element={page("Seller Dashboard")} />
      </Route>

      {/* Admin pages */}
      <Route path="/admin/login" element={page("Admin Login")} />
      <Route path="/admin/dashboard" element={page("Admin Dashboard")} />
      <Route path="/admin/sellers" element={page("Seller Applications")} />
      <Route path="/admin/products" element={page("Product Moderation")} />
    </Routes>
  );
}
