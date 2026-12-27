import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./components/common/MainLayout";
import AdminLayout from "./components/admin/AdminLayout";
import Placeholder from "./pages/Placeholder";
import AdminDashboard from "./pages/admin/AdminDashboard";
import CategoryManagement from "./pages/admin/CategoryManagement";
import InventoryList from "./pages/admin/InventoryList";
import InventoryUpdate from "./pages/admin/InventoryUpdate";
import OrdersList from "./pages/admin/OrdersList";
import OrderDetail from "./pages/admin/OrderDetail";
import CustomersList from "./pages/admin/CustomersList";
import CustomerProfile from "./pages/admin/CustomerProfile";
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
      {/* Customer side */}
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

      {/* Admin login has its own page without the sidebar */}
      <Route path="/admin/login" element={page("Admin Login")} />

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
        <Route path="customers/:id" element={<CustomerProfile />} />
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
