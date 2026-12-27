import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./components/common/MainLayout";
import AdminLayout from "./components/admin/AdminLayout";
import HomePage from "./pages/HomePage";
import WishlistPage from "./pages/WishlistPage";
import Placeholder from "./pages/Placeholder";

// Customer account pages
import CustomerProfile from "./pages/account/CustomerProfile";
import AccountSettings from "./pages/account/AccountSettings";
import AddressManagement from "./pages/account/AddressManagement";

// Admin pages
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import CategoryManagement from "./pages/admin/CategoryManagement";
import InventoryList from "./pages/admin/InventoryList";
import InventoryUpdate from "./pages/admin/InventoryUpdate";
import OrdersList from "./pages/admin/OrdersList";
import OrderDetail from "./pages/admin/OrderDetail";
import CustomersList from "./pages/admin/CustomersList";
import AdminCustomerProfile from "./pages/admin/CustomerProfile";
import SellerApplications from "./pages/admin/SellerApplications";
import SellerApplicationDetail from "./pages/admin/SellerApplicationDetail";
import ProductModeration from "./pages/admin/ProductModeration";
import ReportsAnalytics from "./pages/admin/ReportsAnalytics";
import AdminProfile from "./pages/admin/AdminProfile";
import Notifications from "./pages/admin/Notifications";
import AdminSettings from "./pages/admin/AdminSettings";

const page = (title) => <Placeholder title={title} />;

export default function App() {
  return (
    <Routes>
      {/* Customer side: shared Header and Footer */}
      <Route element={<MainLayout />}>
        {/* Completed pages */}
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
        <Route path="/account/profile" element={<CustomerProfile />} />
        <Route path="/account/settings" element={<AccountSettings />} />
        <Route path="/account/addresses" element={<AddressManagement />} />
        <Route path="/seller/apply" element={page("Become a Seller")} />
        <Route path="/seller/dashboard" element={page("Seller Dashboard")} />
      </Route>

      {/* Admin login has its own page without the sidebar */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Admin side: header + sidebar from AdminLayout */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="categories" element={<CategoryManagement />} />
        <Route path="inventory" element={<InventoryList />} />
        <Route path="inventory/:sku" element={<InventoryUpdate />} />
        <Route path="orders" element={<OrdersList />} />
        <Route path="orders/:id" element={<OrderDetail />} />
        <Route path="products" element={<ProductModeration />} />
        <Route path="customers" element={<CustomersList />} />
        <Route path="customers/:id" element={<AdminCustomerProfile />} />
        <Route path="sellers" element={<SellerApplications />} />
        <Route path="sellers/:id" element={<SellerApplicationDetail />} />
        <Route path="profile" element={<AdminProfile />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="reports" element={<ReportsAnalytics />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
    </Routes>
  );
}