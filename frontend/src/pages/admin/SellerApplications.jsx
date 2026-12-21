import { useState } from "react";
import { Link } from "react-router-dom";
import StatusBadge from "../../components/admin/StatusBadge";
import StatusTabs from "../../components/admin/StatusTabs";
import { SearchIcon } from "../../components/admin/icons";
import { useAdminData } from "../../context/AdminDataContext";

const STATUS_OPTIONS = ["All", "Pending", "Approved", "Rejected"];
const thClass = "px-4 py-3 text-left text-[13px] font-medium text-[#6b7280]";
const tdClass = "whitespace-nowrap px-4 py-3";

export default function SellerApplications() {
  const { sellers } = useAdminData();
  const [status, setStatus] = useState("All");
  const [query, setQuery] = useState("");

  const counts = STATUS_OPTIONS.reduce(
    (acc, option) => ({
      ...acc,
      [option]:
        option === "All"
          ? sellers.length
          : sellers.filter((s) => s.status === option).length,
    }),
    {}
  );

  const q = query.trim().toLowerCase();
  const visible = sellers.filter(
    (s) =>
      (status === "All" || s.status === status) &&
      (!q ||
        [s.shopName, s.contactName, s.email].some((v) =>
          v.toLowerCase().includes(q)
        ))
  );

  return (
    <div>
      <h1 className="text-[28px] font-semibold">Seller Applications</h1>
      <p className="mt-1 text-sm text-[#454545]">
        Review customers who applied to sell on WASTRA.
      </p>
      <p className="mt-1 text-xs text-[#6b7280]">
        Demo only: changes are kept in the browser and reset when you refresh.
      </p>

      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <StatusTabs
          options={STATUS_OPTIONS}
          value={status}
          onChange={setStatus}
          counts={counts}
        />
        <label className="flex h-10 w-full items-center gap-2 rounded-[13px] border border-[#868686] bg-white px-3 lg:w-[340px]">
          <SearchIcon />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by shop, contact or email ..."
            aria-label="Search applications"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
      </div>

      <div className="mt-4 overflow-x-auto rounded-[10px] border border-[#b2b2b2] bg-white">
        <table className="w-full min-w-[820px] text-sm">
          <thead className="border-b border-[#eeeeee]">
            <tr>
              <th className={thClass}>S.N</th>
              <th className={thClass}>Shop Name</th>
              <th className={thClass}>Contact Name</th>
              <th className={thClass}>Email</th>
              <th className={thClass}>Phone</th>
              <th className={thClass}>Applied On</th>
              <th className={thClass}>Status</th>
              <th className={thClass}>Action</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((seller, index) => (
              <tr key={seller._id} className="border-t border-[#eeeeee]">
                <td className={tdClass}>{index + 1}</td>
                <td className={`${tdClass} font-medium`}>{seller.shopName}</td>
                <td className={tdClass}>{seller.contactName}</td>
                <td className={tdClass}>{seller.email}</td>
                <td className={tdClass}>{seller.phone}</td>
                <td className={tdClass}>{seller.appliedOn}</td>
                <td className={tdClass}>
                  <StatusBadge status={seller.status} />
                </td>
                <td className={tdClass}>
                  <Link
                    to={`/admin/sellers/${seller._id}`}
                    className="rounded-lg border border-brand px-3 py-1.5 text-xs font-medium text-brand hover:bg-brand hover:text-white"
                  >
                    Review
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-[#454545]">
            No applications match your search or filter.
          </p>
        )}
      </div>

      <p className="mt-3 text-sm text-[#454545]">
        Showing {visible.length} of {sellers.length} applications
      </p>
    </div>
  );
}
