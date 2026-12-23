import { useState } from "react";
import { Link } from "react-router-dom";
import StatusBadge from "../../components/admin/StatusBadge";
import { SearchIcon } from "../../components/admin/icons";
import { useAdminData } from "../../context/AdminDataContext";
import { formatNpr } from "../../utils/formatters";
import { ORDER_STATUSES, orderTotal } from "../../utils/orders";

const thClass = "px-4 py-3 text-left text-[13px] font-medium text-[#6b7280]";
const tdClass = "whitespace-nowrap px-4 py-3";

export default function OrdersList() {
  const { orders } = useAdminData();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");

  const q = query.trim().toLowerCase();
  const visible = orders.filter(
    (o) =>
      (status === "All" || o.status === status) &&
      (!q ||
        o.id.toLowerCase().includes(q) ||
        o.customer.name.toLowerCase().includes(q) ||
        o.customer.email.toLowerCase().includes(q))
  );

  return (
    <div>
      <h1 className="text-[28px] font-semibold">Orders</h1>
      <p className="mt-1 text-sm text-[#454545]">Manage customer orders.</p>
      <p className="mt-1 text-xs text-[#6b7280]">
        Demo only: changes are kept in the browser and reset when you refresh.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="flex h-10 w-full items-center gap-2 rounded-[13px] border border-[#868686] bg-white px-3 sm:w-[340px]">
          <SearchIcon />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Order ID/Customer.."
            aria-label="Search orders"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="Filter by status"
          className="h-10 rounded-[13px] border border-[#868686] bg-white px-3 text-sm"
        >
          <option value="All">All Status</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4 overflow-x-auto rounded-[10px] border border-[#b2b2b2] bg-white">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="border-b border-[#eeeeee]">
            <tr>
              <th className={thClass}>Order ID</th>
              <th className={thClass}>Customer</th>
              <th className={thClass}>Date</th>
              <th className={thClass}>Total</th>
              <th className={thClass}>Status</th>
              <th className={thClass}>Action</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((order) => (
              <tr key={order.id} className="border-t border-[#eeeeee]">
                <td className={`${tdClass} font-medium`}>#{order.id}</td>
                <td className={tdClass}>
                  <p>{order.customer.name}</p>
                  <p className="text-xs text-[#6b7280]">{order.customer.email}</p>
                </td>
                <td className={tdClass}>{order.placedOn}</td>
                <td className={tdClass}>{formatNpr(orderTotal(order))}</td>
                <td className={tdClass}>
                  <StatusBadge status={order.status} />
                </td>
                <td className={tdClass}>
                  <Link
                    to={`/admin/orders/${order.id}`}
                    className="rounded-lg border border-brand px-3 py-1.5 text-xs font-medium text-brand hover:bg-brand hover:text-white"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-[#454545]">
            No orders match your search or filter.
          </p>
        )}
      </div>

      <p className="mt-3 text-sm text-[#454545]">
        Showing {visible.length} of {orders.length} orders
      </p>
    </div>
  );
}
