import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import StatusBadge from "../../components/admin/StatusBadge";
import { useAdminData } from "../../context/AdminDataContext";
import { formatNpr } from "../../utils/formatters";
import { getStockStatus } from "../../utils/stock";

function Row({ label, children }) {
  return (
    <div>
      <dt className="text-[13px] font-medium text-[#6b7280]">{label}</dt>
      <dd className="mt-1 text-sm">{children}</dd>
    </div>
  );
}

const cardClass = "rounded-[10px] border border-[#b2b2b2] bg-white p-5";

export default function InventoryUpdate() {
  const { sku } = useParams();
  const { inventory, updateStock } = useAdminData();
  const navigate = useNavigate();
  const item = inventory.find((i) => i.sku === sku);

  const [value, setValue] = useState(item ? String(item.stock) : "");
  const [error, setError] = useState("");

  if (!item) {
    return (
      <div>
        <h1 className="text-[28px] font-semibold">Product not found</h1>
        <p className="mt-2 text-sm">This inventory item does not exist.</p>
        <Link to="/admin/inventory" className="mt-4 inline-block text-brand underline">
          Back to Inventory
        </Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim() === "") {
      setError("Enter a stock quantity.");
      return;
    }
    const quantity = Number(value);
    if (!Number.isInteger(quantity) || quantity < 0) {
      setError("Enter a whole number, 0 or more.");
      return;
    }
    if (quantity === item.stock) {
      setError("This is already the current stock. Enter a different quantity.");
      return;
    }
    updateStock(item.sku, quantity);
    navigate("/admin/inventory", {
      state: {
        notice: `Stock for ${item.name} (${item.sku}) was updated from ${item.stock} to ${quantity} (demo only).`,
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Link to="/admin/inventory" className="text-sm text-brand hover:underline">
        ← Back to Inventory
      </Link>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[28px] font-semibold">Product Details</h1>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/inventory")}
            className="rounded-lg border border-[#454545] px-5 py-2.5 text-sm font-medium hover:bg-[#f3eeea]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-dark"
          >
            Update Stock
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <section className={cardClass}>
          <h2 className="text-base font-semibold">Update Stock</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <Row label="Product">{item.name}</Row>
            <Row label="SKU">{item.sku}</Row>
            <Row label="Size">{item.size}</Row>
            <Row label="Current Stock">{item.stock}</Row>
          </dl>

          <div className="mt-5">
            <label htmlFor="new-stock" className="block text-sm font-medium">
              New Stock Quantity
            </label>
            <input
              id="new-stock"
              type="number"
              min="0"
              step="1"
              inputMode="numeric"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setError("");
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "new-stock-error" : "new-stock-hint"}
              className={`mt-2 h-11 w-full rounded-[10px] border bg-white px-4 text-sm outline-none focus:outline-2 focus:outline-offset-2 focus:outline-brand ${
                error ? "border-[#b3261e]" : "border-[#454545]"
              }`}
            />
            {error ? (
              <p id="new-stock-error" className="mt-1.5 text-xs text-[#b3261e]">
                {error}
              </p>
            ) : (
              <p id="new-stock-hint" className="mt-1.5 text-xs text-[#6b7280]">
                Update the stock quantity to keep your inventory accurate.
              </p>
            )}
          </div>
        </section>

        <section className={cardClass}>
          <h2 className="text-base font-semibold">Details</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <Row label="Category">{item.category}</Row>
            <Row label="Variant">
              {item.size} / {item.color}
            </Row>
            <Row label="Price">{formatNpr(item.price)}</Row>
            <Row label="Stock">
              <StatusBadge status={getStockStatus(item.stock)} />
            </Row>
          </dl>
        </section>
      </div>
    </form>
  );
}
