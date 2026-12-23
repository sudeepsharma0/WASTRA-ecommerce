import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import StatusBadge from "../../components/admin/StatusBadge";
import { SearchIcon } from "../../components/admin/icons";
import { useAdminData } from "../../context/AdminDataContext";
import { formatNumber } from "../../utils/formatters";
import { getStockStatus } from "../../utils/stock";

const STATUS_OPTIONS = ["All", "In Stock", "Low Stock", "Out of Stock"];
const thClass = "px-4 py-3 text-left text-[13px] font-medium text-[#6b7280]";
const tdClass = "whitespace-nowrap px-4 py-3";

export default function InventoryList() {
  const { inventory } = useAdminData();
  const location = useLocation();
  const notice = location.state?.notice ?? "";

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("default");

  const totalStock = inventory.reduce((sum, i) => sum + i.stock, 0);
  const lowCount = inventory.filter((i) => getStockStatus(i.stock) === "Low Stock").length;
  const outCount = inventory.filter((i) => getStockStatus(i.stock) === "Out of Stock").length;

  const q = query.trim().toLowerCase();
  const filtered = inventory.filter(
    (i) =>
      (status === "All" || getStockStatus(i.stock) === status) &&
      (!q || i.name.toLowerCase().includes(q) || i.sku.toLowerCase().includes(q))
  );
  const visible = [...filtered].sort((a, b) =>
    sort === "low" ? a.stock - b.stock : sort === "high" ? b.stock - a.stock : 0
  );

  const selectClass =
    "h-10 rounded-[13px] border border-[#868686] bg-white px-3 text-sm";

  return (
    <div>
      <h1 className="text-[28px] font-semibold">Inventory</h1>
      <p className="mt-1 text-sm text-[#454545]">Monitor and update product stock.</p>
      <p className="mt-1 text-xs text-[#6b7280]">
        Demo only: changes are kept in the browser and reset when you refresh.
      </p>

      <section
        aria-label="Stock summary"
        className="mt-6 grid gap-4 sm:grid-cols-3"
      >
        {[
          ["Total Stock", formatNumber(totalStock)],
          ["Low Stock", lowCount],
          ["Out of Stock", outCount],
        ].map(([label, value]) => (
          <div key={label} className="rounded-[10px] border border-[#b2b2b2] bg-white p-4">
            <p className="text-sm font-medium">{label}</p>
            <p className="mt-1 text-[28px] font-bold leading-tight">{value}</p>
          </div>
        ))}
      </section>

      {notice && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-[#0e630b] bg-[#e6f8ea] px-4 py-3 text-sm text-[#0e630b]"
        >
          {notice}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="flex h-10 w-full items-center gap-2 rounded-[13px] border border-[#868686] bg-white px-3 lg:w-[320px]">
          <SearchIcon />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products.."
            aria-label="Search products"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="Filter by status"
          className={selectClass}
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option === "All" ? "All Status" : option}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort by stock"
          className={selectClass}
        >
          <option value="default">Stock</option>
          <option value="low">Low to high</option>
          <option value="high">High to low</option>
        </select>
      </div>

      <div className="mt-4 overflow-x-auto rounded-[10px] border border-[#b2b2b2] bg-white">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="border-b border-[#eeeeee]">
            <tr>
              <th className={thClass}>Product</th>
              <th className={thClass}>SKU</th>
              <th className={thClass}>Variant</th>
              <th className={thClass}>Stock</th>
              <th className={thClass}>Status</th>
              <th className={thClass}>Action</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((item) => (
              <tr key={item.sku} className="border-t border-[#eeeeee]">
                <td className={tdClass}>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-xs text-[#6b7280]">{item.category}</p>
                </td>
                <td className={tdClass}>{item.sku}</td>
                <td className={tdClass}>
                  {item.size} / {item.color}
                </td>
                <td className={tdClass}>{item.stock}</td>
                <td className={tdClass}>
                  <StatusBadge status={getStockStatus(item.stock)} />
                </td>
                <td className={tdClass}>
                  <Link
                    to={`/admin/inventory/${item.sku}`}
                    className="rounded-lg border border-brand px-3 py-1.5 text-xs font-medium text-brand hover:bg-brand hover:text-white"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-[#454545]">
            No products match your search or filter.
          </p>
        )}
      </div>

      <p className="mt-3 text-sm text-[#454545]">
        Showing {visible.length} of {inventory.length} items
      </p>
    </div>
  );
}
