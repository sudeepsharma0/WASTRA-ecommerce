import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./components/common/MainLayout";
import Placeholder from "./pages/Placeholder";
import CustomerProfile from "./pages/account/CustomerProfile";
import AccountSettings from "./pages/account/AccountSettings";
import AddressManagement from "./pages/account/AddressManagement";
import AdminLogin from "./pages/admin/AdminLogin";
import RegisterPage from "./pages/auth/RegisterPage";
import LoginPage from "./pages/auth/LoginPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";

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
          
          {/* <Route path="/register" element={page("Register")} />
          <Route path="/forgot-password" element={page("Forgot Password")} /> */}
          <Route path="/account/profile" element={<CustomerProfile />} />
          <Route path="/account/settings" element={<AccountSettings />} />
          <Route path="/account/addresses" element={<AddressManagement />} />
          <Route path="/seller/apply" element={page("Become a Seller")} />
          <Route path="/seller/dashboard" element={page("Seller Dashboard")} />
      </Route>
      <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={page("Admin Dashboard")} />
        <Route path="/admin/sellers" element={page("Seller Applications")} />
        <Route path="/admin/products" element={page("Product Moderation")} />

        // Authentication routes
        <Route path="/" element={<Navigate to="/register" replace />} />
        <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<h1>Reset Password Page</h1>} />
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
  );
}
