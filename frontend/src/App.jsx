import { Routes, Route } from "react-router-dom";

import MainLayout from "./components/common/MainLayout";
import HomePage from "./pages/HomePage";
import WishlistPage from "./pages/WishlistPage";
import Placeholder from "./pages/Placeholder";

// Sudeep's customer account pages
import CustomerProfile from "./pages/account/CustomerProfile";
import AccountSettings from "./pages/account/AccountSettings";
import AddressManagement from "./pages/account/AddressManagement";

const page = (title) => <Placeholder title={title} />;

export default function App() {
  return (
    <Routes>
      {/* Shared Header and Footer */}
      <Route element={<MainLayout />}>
        {/* Completed Homepage and Wishlist */}
        <Route path="/" element={<HomePage />} />
        <Route path="/wishlist" element={<WishlistPage />} />

        {/* Product and shopping pages */}
        <Route path="/products" element={page("Product Listing")} />
        <Route path="/products/:id" element={page("Product Details")} />
        <Route path="/cart" element={page("Cart")} />
        <Route path="/checkout" element={page("Checkout")} />
        <Route path="/orders/:id" element={page("Order Tracking")} />

        {/* Authentication pages */}
        <Route path="/login" element={page("Login")} />
        <Route path="/register" element={page("Register")} />
        <Route path="/forgot-password" element={page("Forgot Password")} />

        {/* Sudeep's customer account pages */}
        <Route path="/account/profile" element={<CustomerProfile />} />
        <Route path="/account/settings" element={<AccountSettings />} />
        <Route path="/account/addresses" element={<AddressManagement />} />

        {/* Seller pages */}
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