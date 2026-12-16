import { Routes, Route } from "react-router-dom";
import MainLayout from "./components/common/MainLayout";
import Placeholder from "./pages/Placeholder";

const page = (title) => <Placeholder title={title} />;

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={page("Homepage")} />
        <Route path="/products" element={page("Product Listing")} />
        <Route path="/products/:id" element={page("Product Details")} />
        <Route path="/wishlist" element={page("Wishlist")} />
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

      <Route path="/admin/login" element={page("Admin Login")} />
      <Route path="/admin/dashboard" element={page("Admin Dashboard")} />
      <Route path="/admin/sellers" element={page("Seller Applications")} />
      <Route path="/admin/products" element={page("Product Moderation")} />
    </Routes>
  );
}