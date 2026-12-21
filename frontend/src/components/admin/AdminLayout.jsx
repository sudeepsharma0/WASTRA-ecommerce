import { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminDataProvider from "../../context/AdminDataProvider";
import AdminHeader from "./AdminHeader";
import AdminSidebar from "./AdminSidebar";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <AdminDataProvider>
      <div className="min-h-screen bg-cream">
        <AdminHeader
          menuOpen={sidebarOpen}
          onMenuClick={() => setSidebarOpen((v) => !v)}
        />
        <div className="flex">
          <AdminSidebar
            open={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />
          <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-10">
            <Outlet />
          </main>
        </div>
      </div>
    </AdminDataProvider>
  );
}
