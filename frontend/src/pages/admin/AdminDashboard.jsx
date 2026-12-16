import { Link } from "react-router-dom";
import StatCard from "../../components/admin/StatCard";
import StatusBadge from "../../components/admin/StatusBadge";
import SalesChart from "../../components/admin/SalesChart";
import {
  ArrowRightIcon,
  BagIcon,
  CashIcon,
  PackageIcon,
  UsersIcon,
} from "../../components/admin/icons";
import {
  dashboardStats,
  lowStockProducts,
  recentOrders,
  salesByMonth,
} from "../../data/adminDashboardData";

const STAT_ICONS = {
  orders: BagIcon,
  revenue: CashIcon,
  customers: UsersIcon,
  products: PackageIcon,
};

const formatNumber = (n) => n.toLocaleString("en-IN");
const formatNpr = (n) => `NPR ${formatNumber(n)}`;

const cardClass = "rounded-[10px] border border-[#b2b2b2] bg-white p-5";
const thClass = "pb-3 pr-3 text-[13px] font-medium text-[#6b7280]";

function ViewAll({ to }) {
  return (
    <Link to={to} className="flex items-center gap-1 text-[13px] hover:text-brand">
      View all
      <ArrowRightIcon />
    </Link>
  );
}

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-[28px] font-semibold">Admin Dashboard</h1>

      <section
        aria-label="Summary"
        className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {dashboardStats.map((stat) => (
          <StatCard
            key={stat.id}
            label={stat.label}
            icon={STAT_ICONS[stat.id]}
            value={stat.currency ? formatNpr(stat.value) : formatNumber(stat.value)}
          />
        ))}
      </section>

      <div className="mt-4 grid gap-4 xl:grid-cols-5">
        <section className={`${cardClass} rounded-2xl xl:col-span-3`}>
          <div className="flex items-center justify-between pb-4">
            <h2 className="text-base font-medium">Sales Overview</h2>
            <span className="text-sm text-[#454545]">Yearly</span>
          </div>
          <SalesChart data={salesByMonth} />
        </section>

        <section className={`${cardClass} xl:col-span-2`}>
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Recent Orders</h2>
            <ViewAll to="/admin/orders" />
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr>
                  <th className={thClass}>Order ID</th>
                  <th className={thClass}>Customer</th>
                  <th className={thClass}>Amount</th>
                  <th className={thClass}>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-t border-[#eeeeee]">
                    <td className="whitespace-nowrap py-2 pr-3">{order.id}</td>
                    <td className="whitespace-nowrap py-2 pr-3">{order.customer}</td>
                    <td className="whitespace-nowrap py-2 pr-3">
                      {formatNpr(order.amount)}
                    </td>
                    <td className="py-2">
                      <StatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={`${cardClass} xl:col-span-2`}>
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Low Stock Products</h2>
            <ViewAll to="/admin/inventory" />
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr>
                  <th className={thClass}>Product</th>
                  <th className={thClass}>SKU</th>
                  <th className={thClass}>Stock</th>
                  <th className={thClass}>Status</th>
                </tr>
              </thead>
              <tbody>
                {lowStockProducts.map((product) => (
                  <tr key={product.sku} className="border-t border-[#eeeeee]">
                    <td className="whitespace-nowrap py-2 pr-3">{product.name}</td>
                    <td className="whitespace-nowrap py-2 pr-3">{product.sku}</td>
                    <td className="py-2 pr-3">{product.stock}</td>
                    <td className="py-2">
                      <StatusBadge status="Low Stock" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
