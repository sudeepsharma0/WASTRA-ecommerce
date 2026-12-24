import { useState } from "react";
import { Link } from "react-router-dom";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import CustomerFormDialog from "../../components/admin/CustomerFormDialog";
import StatusBadge from "../../components/admin/StatusBadge";
import { SearchIcon } from "../../components/admin/icons";
import { useAdminData } from "../../context/AdminDataContext";
import {
  CUSTOMER_STATUSES,
  JOINED_OPTIONS,
  matchesJoined,
} from "../../utils/customers";

const thClass = "px-4 py-3 text-left text-[13px] font-medium text-[#6b7280]";
const tdClass = "whitespace-nowrap px-4 py-3";
const selectClass = "h-10 rounded-[13px] border border-[#868686] bg-white px-3 text-sm";

export default function CustomersList() {
  const { customers, addCustomer, setCustomerStatus } = useAdminData();

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [joined, setJoined] = useState("Anytime");
  const [formOpen, setFormOpen] = useState(false);
  const [toggle, setToggle] = useState(null); // customer to block or unblock
  const [notice, setNotice] = useState("");

  const q = query.trim().toLowerCase();
  const visible = customers.filter(
    (c) =>
      (status === "All" || c.status === status) &&
      matchesJoined(c.joinedOn, joined) &&
      (!q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.includes(q))
  );

  const blocking = toggle && toggle.status !== "Blocked";

  const handleSave = (data) => {
    addCustomer(data);
    setNotice(`${data.name} was added (demo only).`);
    setFormOpen(false);
  };

  const handleToggle = () => {
    const next = blocking ? "Blocked" : "Active";
    setCustomerStatus(toggle.id, next);
    setNotice(`${toggle.name} was ${blocking ? "blocked" : "unblocked"} (demo only).`);
    setToggle(null);
  };

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold">Customer List</h1>
          <p className="mt-1 text-sm text-[#454545]">
            Manage and view all registered customers
          </p>
          <p className="mt-1 text-xs text-[#6b7280]">
            Demo only: changes are kept in the browser and reset when you refresh.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setFormOpen(true)}
          className="rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-dark"
        >
          Add Customer
        </button>
      </div>

      {notice && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-[#0e630b] bg-[#e6f8ea] px-4 py-3 text-sm text-[#0e630b]"
        >
          {notice}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="flex h-10 w-full items-center gap-2 rounded-[13px] border border-[#868686] bg-white px-3 lg:w-[360px]">
          <SearchIcon />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, email or phone ..."
            aria-label="Search customers"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="Filter by status"
          className={selectClass}
        >
          <option value="All">All Status</option>
          {CUSTOMER_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          value={joined}
          onChange={(e) => setJoined(e.target.value)}
          aria-label="Filter by date joined"
          className={selectClass}
        >
          {JOINED_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option === "Anytime" ? "Date Joined" : option}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4 overflow-x-auto rounded-[10px] border border-[#b2b2b2] bg-white">
        <table className="w-full min-w-[820px] text-sm">
          <thead className="border-b border-[#eeeeee]">
            <tr>
              <th className={thClass}>S.N</th>
              <th className={thClass}>Name</th>
              <th className={thClass}>Email</th>
              <th className={thClass}>Phone</th>
              <th className={thClass}>Joined Date</th>
              <th className={thClass}>Status</th>
              <th className={thClass}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((customer, index) => (
              <tr key={customer.id} className="border-t border-[#eeeeee]">
                <td className={tdClass}>{index + 1}</td>
                <td className={`${tdClass} font-medium`}>{customer.name}</td>
                <td className={tdClass}>{customer.email}</td>
                <td className={tdClass}>{customer.phone}</td>
                <td className={tdClass}>{customer.joinedOn}</td>
                <td className={tdClass}>
                  <StatusBadge status={customer.status} />
                </td>
                <td className={tdClass}>
                  <div className="flex gap-2">
                    <Link
                      to={`/admin/customers/${customer.id}`}
                      className="rounded-lg border border-brand px-3 py-1.5 text-xs font-medium text-brand hover:bg-brand hover:text-white"
                    >
                      View
                    </Link>
                    <button
                      type="button"
                      onClick={() => setToggle(customer)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                        customer.status === "Blocked"
                          ? "border-[#0e630b] text-[#0e630b] hover:bg-[#b2eebe]"
                          : "border-[#a50808] text-[#a50808] hover:bg-[#ffd3d3]"
                      }`}
                    >
                      {customer.status === "Blocked" ? "Unblock" : "Block"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-[#454545]">
            No customers match your search or filter.
          </p>
        )}
      </div>

      <p className="mt-3 text-sm text-[#454545]">
        Showing {visible.length} of {customers.length} customers
      </p>

      {formOpen && (
        <CustomerFormDialog
          customer={null}
          existingEmails={customers.map((c) => c.email)}
          onSave={handleSave}
          onCancel={() => setFormOpen(false)}
        />
      )}

      <ConfirmDialog
        open={Boolean(toggle)}
        title={blocking ? "Block this customer?" : "Unblock this customer?"}
        message={
          toggle
            ? blocking
              ? `${toggle.name} will not be able to log in or place orders. This is a demo action.`
              : `${toggle.name} will become Active again. This is a demo action.`
            : ""
        }
        confirmLabel={blocking ? "Block" : "Unblock"}
        danger={Boolean(blocking)}
        onConfirm={handleToggle}
        onCancel={() => setToggle(null)}
      />
    </div>
  );
}
