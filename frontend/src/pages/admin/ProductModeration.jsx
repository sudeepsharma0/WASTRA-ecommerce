import { useState } from "react";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import StatusBadge from "../../components/admin/StatusBadge";
import StatusTabs from "../../components/admin/StatusTabs";
import { SearchIcon } from "../../components/admin/icons";
import { useAdminData } from "../../context/AdminDataContext";
import { formatNpr } from "../../utils/formatters";

const STATUS_OPTIONS = ["All", "Pending", "Active", "Rejected"];
const thClass = "px-4 py-3 text-left text-[13px] font-medium text-[#6b7280]";
const tdClass = "whitespace-nowrap px-4 py-3";

const approveBtn =
  "rounded-lg border border-[#0e630b] px-3 py-1.5 text-xs font-medium text-[#0e630b] hover:bg-[#b2eebe]";
const rejectBtn =
  "rounded-lg border border-[#a50808] px-3 py-1.5 text-xs font-medium text-[#a50808] hover:bg-[#ffd3d3]";

export default function ProductModeration() {
  const { products, sellers, updateProductStatus } = useAdminData();
  const [status, setStatus] = useState("All");
  const [query, setQuery] = useState("");
  const [pending, setPending] = useState(null); // { product, nextStatus }
  const [notice, setNotice] = useState("");

  const shopName = (sellerId) =>
    sellers.find((s) => s._id === sellerId)?.shopName ?? "Unknown seller";

  const counts = STATUS_OPTIONS.reduce(
    (acc, option) => ({
      ...acc,
      [option]:
        option === "All"
          ? products.length
          : products.filter((p) => p.status === option).length,
    }),
    {}
  );

  const q = query.trim().toLowerCase();
  const visible = products.filter(
    (p) =>
      (status === "All" || p.status === status) &&
      (!q ||
        p.name.toLowerCase().includes(q) ||
        shopName(p.sellerId).toLowerCase().includes(q))
  );

  const handleConfirm = () => {
    updateProductStatus(pending.product._id, pending.nextStatus);
    const word = pending.nextStatus === "Active" ? "approved" : "rejected";
    setNotice(`"${pending.product.name}" was ${word} (demo only).`);
    setPending(null);
  };

  const approving = pending?.nextStatus === "Active";

  return (
    <div>
      <h1 className="text-[28px] font-semibold">Product Moderation</h1>
      <p className="mt-1 text-sm text-[#454545]">
        Review products submitted by sellers before they appear in the store.
      </p>
      <p className="mt-1 text-xs text-[#6b7280]">
        Demo only: changes are kept in the browser and reset when you refresh.
      </p>

      <section
        aria-label="Product summary"
        className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {[
          ["Total Products", counts.All],
          ["Pending Review", counts.Pending],
          ["Active Products", counts.Active],
          ["Rejected", counts.Rejected],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-[10px] border border-[#b2b2b2] bg-white p-4"
          >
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

      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <StatusTabs
          options={STATUS_OPTIONS}
          value={status}
          onChange={setStatus}
          counts={counts}
        />
        <label className="flex h-10 w-full items-center gap-2 rounded-[13px] border border-[#868686] bg-white px-3 lg:w-[300px]">
          <SearchIcon />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products or sellers.."
            aria-label="Search products"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
      </div>

      <div className="mt-4 overflow-x-auto rounded-[10px] border border-[#b2b2b2] bg-white">
        <table className="w-full min-w-[860px] text-sm">
          <thead className="border-b border-[#eeeeee]">
            <tr>
              <th className={thClass}>Product</th>
              <th className={thClass}>Seller</th>
              <th className={thClass}>Price</th>
              <th className={thClass}>Variant</th>
              <th className={thClass}>Stock</th>
              <th className={thClass}>Status</th>
              <th className={thClass}>Action</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((product) => {
              const first = product.variants[0];
              const extra = product.variants.length - 1;
              const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
              return (
                <tr key={product._id} className="border-t border-[#eeeeee]">
                  <td className={tdClass}>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-xs text-[#6b7280]">{product.category}</p>
                  </td>
                  <td className={tdClass}>{shopName(product.sellerId)}</td>
                  <td className={tdClass}>
                    {product.discountPrice ? (
                      <>
                        <span>{formatNpr(product.discountPrice)}</span>{" "}
                        <span className="text-xs text-[#6b7280] line-through">
                          {formatNpr(product.price)}
                        </span>
                      </>
                    ) : (
                      formatNpr(product.price)
                    )}
                  </td>
                  <td className={tdClass}>
                    {first.size} / {first.color}
                    {extra > 0 && (
                      <span className="text-xs text-[#6b7280]"> +{extra} more</span>
                    )}
                  </td>
                  <td className={tdClass}>{totalStock}</td>
                  <td className={tdClass}>
                    <StatusBadge status={product.status} />
                  </td>
                  <td className={tdClass}>
                    <div className="flex gap-2">
                      {product.status !== "Active" && (
                        <button
                          type="button"
                          className={approveBtn}
                          onClick={() => setPending({ product, nextStatus: "Active" })}
                        >
                          Approve
                        </button>
                      )}
                      {product.status !== "Rejected" && (
                        <button
                          type="button"
                          className={rejectBtn}
                          onClick={() => setPending({ product, nextStatus: "Rejected" })}
                        >
                          Reject
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {visible.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-[#454545]">
            No products match your search or filter.
          </p>
        )}
      </div>

      <p className="mt-3 text-sm text-[#454545]">
        Showing {visible.length} of {products.length} products
      </p>

      <ConfirmDialog
        open={Boolean(pending)}
        title={approving ? "Approve this product?" : "Reject this product?"}
        message={
          pending
            ? approving
              ? `"${pending.product.name}" will be approved and shown in the store. This is a demo action.`
              : `"${pending.product.name}" will be rejected and hidden from the store. This is a demo action.`
            : ""
        }
        confirmLabel={approving ? "Approve" : "Reject"}
        danger={!approving}
        onConfirm={handleConfirm}
        onCancel={() => setPending(null)}
      />
    </div>
  );
}
