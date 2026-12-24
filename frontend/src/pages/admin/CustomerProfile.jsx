import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import CustomerFormDialog from "../../components/admin/CustomerFormDialog";
import StatusBadge from "../../components/admin/StatusBadge";
import { useAdminData } from "../../context/AdminDataContext";
import { customerStats } from "../../utils/customers";
import { formatNpr } from "../../utils/formatters";
import { orderTotal } from "../../utils/orders";

const cardClass = "rounded-[10px] border border-[#b2b2b2] bg-white p-5";
const thClass = "px-3 py-2 text-left text-[13px] font-medium text-[#6b7280]";
const tdClass = "whitespace-nowrap px-3 py-3";

function Info({ label, children }) {
  return (
    <div>
      <dt className="text-[13px] font-medium text-[#6b7280]">{label}</dt>
      <dd className="mt-1 text-sm">{children || "—"}</dd>
    </div>
  );
}

export default function CustomerProfile() {
  const { id } = useParams();
  const { customers, orders, updateCustomer, setCustomerStatus } = useAdminData();
  const customer = customers.find((c) => c.id === id);

  const [tab, setTab] = useState("orders");
  const [editOpen, setEditOpen] = useState(false);
  const [toggleOpen, setToggleOpen] = useState(false);
  const [notice, setNotice] = useState("");

  if (!customer) {
    return (
      <div>
        <h1 className="text-[28px] font-semibold">Customer not found</h1>
        <p className="mt-2 text-sm">This customer does not exist.</p>
        <Link to="/admin/customers" className="mt-4 inline-block text-brand underline">
          Back to Customers
        </Link>
      </div>
    );
  }

  const stats = customerStats(customer, orders);
  const blocked = customer.status === "Blocked";
  const initials = customer.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleSave = (data) => {
    updateCustomer(customer.id, data);
    setNotice(`${data.name} was updated (demo only).`);
    setEditOpen(false);
  };

  const handleToggle = () => {
    setCustomerStatus(customer.id, blocked ? "Active" : "Blocked");
    setNotice(`${customer.name} was ${blocked ? "unblocked" : "blocked"} (demo only).`);
    setToggleOpen(false);
  };

  const tabClass = (name) =>
    `border-b-2 px-4 py-2 text-sm font-medium ${
      tab === name ? "border-brand text-brand" : "border-transparent text-[#454545] hover:text-black"
    }`;

  return (
    <div>
      <Link to="/admin/customers" className="text-sm text-brand hover:underline">
        ← Back to Customers
      </Link>

      <h1 className="mt-3 text-[28px] font-semibold">Customer Profile</h1>
      <p className="mt-1 text-sm text-[#454545]">
        View and manage customer details, order history and account information.
      </p>

      {notice && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-[#0e630b] bg-[#e6f8ea] px-4 py-3 text-sm text-[#0e630b]"
        >
          {notice}
        </p>
      )}

      <section className={`${cardClass} mt-6`}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="flex size-14 items-center justify-center rounded-full bg-[#4b2e2b] text-lg font-medium text-white"
            >
              {initials}
            </span>
            <div>
              <p className="flex flex-wrap items-center gap-2 text-lg font-semibold">
                {customer.name}
                <StatusBadge status={customer.status} />
              </p>
              <p className="text-sm text-[#454545]">{customer.email}</p>
              <p className="text-sm text-[#454545]">{customer.phone}</p>
              {customer.address && (
                <p className="text-sm text-[#454545]">{customer.address}</p>
              )}
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setEditOpen(true)}
              className="rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-dark"
            >
              Edit Customer
            </button>
            <button
              type="button"
              onClick={() => setToggleOpen(true)}
              className={`rounded-lg border px-5 py-2.5 text-sm font-medium ${
                blocked
                  ? "border-[#0e630b] text-[#0e630b] hover:bg-[#b2eebe]"
                  : "border-[#a50808] text-[#a50808] hover:bg-[#ffd3d3]"
              }`}
            >
              {blocked ? "Unblock" : "Block"}
            </button>
          </div>
        </div>

        <dl className="mt-5 grid gap-4 border-t border-[#eeeeee] pt-5 sm:grid-cols-2 lg:grid-cols-4">
          <Info label="Customer ID">{customer.id}</Info>
          <Info label="Join Date">{customer.joinedOn}</Info>
          <Info label="Gender">{customer.gender}</Info>
          <Info label="Date of Birth">{customer.dateOfBirth}</Info>
        </dl>
        {customer.notes && (
          <p className="mt-4 text-sm">
            <span className="font-medium">Notes: </span>
            {customer.notes}
          </p>
        )}
      </section>

      <section aria-label="Customer summary" className="mt-4 grid gap-4 sm:grid-cols-3">
        {[
          ["Total Orders", stats.totalOrders],
          ["Total Spent", formatNpr(stats.totalSpent)],
          ["Last Order", stats.lastOrder],
        ].map(([label, value]) => (
          <div key={label} className="rounded-[10px] border border-[#b2b2b2] bg-white p-4">
            <p className="text-sm font-medium">{label}</p>
            <p className="mt-1 text-2xl font-bold leading-tight">{value}</p>
          </div>
        ))}
      </section>

      <div role="tablist" aria-label="Customer details" className="mt-6 flex border-b border-[#b2b2b2]">
        <button role="tab" type="button" aria-selected={tab === "orders"} onClick={() => setTab("orders")} className={tabClass("orders")}>
          Order History
        </button>
        <button role="tab" type="button" aria-selected={tab === "addresses"} onClick={() => setTab("addresses")} className={tabClass("addresses")}>
          Addresses ({customer.addresses.length})
        </button>
      </div>

      <div role="tabpanel" className={`${cardClass} mt-4`}>
        {tab === "orders" ? (
          stats.orders.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#454545]">
              This customer has not placed any orders yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm">
                <thead className="border-b border-[#eeeeee]">
                  <tr>
                    <th className={thClass}>Order ID</th>
                    <th className={thClass}>Date</th>
                    <th className={thClass}>Amount</th>
                    <th className={thClass}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.orders.map((order) => (
                    <tr key={order.id} className="border-t border-[#eeeeee]">
                      <td className={tdClass}>
                        <Link to={`/admin/orders/${order.id}`} className="font-medium text-brand hover:underline">
                          #{order.id}
                        </Link>
                      </td>
                      <td className={tdClass}>{order.placedOn}</td>
                      <td className={tdClass}>{formatNpr(orderTotal(order))}</td>
                      <td className={tdClass}>
                        <StatusBadge status={order.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : customer.addresses.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#454545]">
            No saved addresses.
          </p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {customer.addresses.map((address) => (
              <li key={address.label} className="rounded-[10px] border border-[#b2b2b2] p-4">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  {address.label}
                  {address.isDefault && (
                    <span className="rounded-full bg-[#f3eeea] px-2 py-0.5 text-xs font-medium text-brand">
                      Default
                    </span>
                  )}
                </p>
                <p className="mt-1 text-sm text-[#454545]">{address.line}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {editOpen && (
        <CustomerFormDialog
          customer={customer}
          existingEmails={customers.filter((c) => c.id !== customer.id).map((c) => c.email)}
          onSave={handleSave}
          onCancel={() => setEditOpen(false)}
        />
      )}

      <ConfirmDialog
        open={toggleOpen}
        title={blocked ? "Unblock this customer?" : "Block this customer?"}
        message={
          blocked
            ? `${customer.name} will become Active again. This is a demo action.`
            : `${customer.name} will not be able to log in or place orders. This is a demo action.`
        }
        confirmLabel={blocked ? "Unblock" : "Block"}
        danger={!blocked}
        onConfirm={handleToggle}
        onCancel={() => setToggleOpen(false)}
      />
    </div>
  );
}
