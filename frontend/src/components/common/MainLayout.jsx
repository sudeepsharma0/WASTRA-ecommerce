import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header goes here */}
      <main className="flex-1">
        <Outlet />
      </main>
      {/* Footer goes here */}
    </div>
  );
}