import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import OrderProgress from "../../components/admin/OrderProgress";
import OrderStatusDialog from "../../components/admin/OrderStatusDialog";
import StatusBadge from "../../components/admin/StatusBadge";
import { useAdminData } from "../../context/AdminDataContext";
import { formatNpr } from "../../utils/formatters";
import {
  NEXT_STATUSES,
  PAYMENT_LABELS,
  orderSubtotal,
  orderTotal,
} from "../../utils/orders";

const cardClass = "rounded-[10px] border border-[#b2b2b2] bg-white p-5";
const thClass = "px-3 py-2 text-left text-[13px] font-medium text-[#6b7280]";
const tdClass = "whitespace-nowrap px-3 py-3";

function Row({ label, children }) {
  return (
    <div className="flex justify-between gap-4 py-1.5 text-sm">
      <dt className="text-[#6b7280]">{label}</dt>
      <dd className="text-right font-medium">{children}</dd>
    </div>
  );
}

export default function OrderDetail() {
  const { id } = useParams();
  const { orders, updateOrderStatus } = useAdminData();
  const order = orders.find((o) => o.id === id);

  const [statusOpen, setStatusOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [notice, setNotice] = useState("");

  if (!order) {
    return (
      <div>
        <h1 className="text-[28px] font-semibold">Order not found</h1>
        <p className="mt-2 text-sm">This order does not exist.</p>
        <Link to="/admin/orders" className="mt-4 inline-block text-brand underline">
          Back to Orders
        </Link>
      </div>
    );
  }

  const allowed = NEXT_STATUSES[order.status];
  const canCancel = allowed.includes("Cancelled");
  const { customer } = order;
  const initials = customer.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleSave = ({ status, trackingId, note }) => {
    updateOrderStatus(order.id, status, { trackingId, note });
    setNotice(`Order #${order.id} status changed to ${status} (demo only).`);
    setStatusOpen(false);
  };

  const handleCancel = () => {
    updateOrderStatus(order.id, "Cancelled", { note: "Cancelled by admin" });
    setNotice(`Order #${order.id} was cancelled (demo only).`);
    setCancelOpen(false);
  };

  return (
    <div>
      <Link to="/admin/orders" className="text-sm text-brand hover:underline">
        ← Back to Orders
      </Link>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold">Order Details</h1>
          <p className="mt-1 flex flex-wrap items-center gap-3 text-sm text-[#454545]">
            <span>
              Order #{order.id} · Placed on: {order.placedOn}
            </span>
            <StatusBadge status={order.status} />
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            disabled={!canCancel}
            onClick={() => setCancelOpen(true)}
            className="rounded-lg border border-[#a50808] px-5 py-2.5 text-sm font-medium text-[#a50808] hover:bg-[#ffd3d3] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
          >
            Cancel Order
          </button>
          <button
            type="button"
            disabled={allowed.length === 0}
            onClick={() => setStatusOpen(true)}
            className="rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
          >
            Update Status
          </button>
        </div>
      </div>

      {allowed.length === 0 && (
        <p className="mt-2 text-xs text-[#6b7280]">
          This order is {order.status}, so its status can no longer be changed.
        </p>
      )}

      {notice && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-[#0e630b] bg-[#e6f8ea] px-4 py-3 text-sm text-[#0e630b]"
        >
          {notice}
        </p>
      )}

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="grid content-start gap-4 lg:col-span-2">
          <section className={cardClass}>
            <h2 className="text-base font-semibold">Ordered Items</h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm">
                <thead className="border-b border-[#eeeeee]">
                  <tr>
                    <th className={thClass}>Product</th>
                    <th className={thClass}>SKU</th>
                    <th className={thClass}>Variant</th>
                    <th className={thClass}>Price</th>
                    <th className={thClass}>Qty</th>
                    <th className={thClass}>Total Price</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item) => (
                    <tr key={item.sku} className="border-t border-[#eeeeee]">
                      <td className={`${tdClass} font-medium`}>{item.name}</td>
                      <td className={tdClass}>{item.sku}</td>
                      <td className={tdClass}>
                        {item.size} / {item.color}
                      </td>
                      <td className={tdClass}>{formatNpr(item.price)}</td>
                      <td className={tdClass}>{item.qty}</td>
                      <td className={tdClass}>{formatNpr(item.price * item.qty)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className={cardClass}>
            <h2 className="text-base font-semibold">Order Progress</h2>
            <div className="mt-4">
              <OrderProgress order={order} />
            </div>
          </section>

          <section className={cardClass}>
            <h2 className="text-base font-semibold">Order History</h2>
            <ul className="mt-3 divide-y divide-[#eeeeee]">
              {order.history.map((item, index) => (
                <li key={index} className="py-3 text-sm">
                  <p className="text-xs text-[#6b7280]">By : {item.by}</p>
                  <p className="font-medium">{item.event}</p>
                  {item.note && <p className="text-[#454545]">Note: {item.note}</p>}
                  <p className="text-xs text-[#6b7280]">{item.time}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="grid content-start gap-4">
          <section className={cardClass}>
            <h2 className="text-base font-semibold">Customer Details</h2>
            <div className="mt-3 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex size-11 items-center justify-center rounded-full bg-[#4b2e2b] text-sm font-medium text-white"
              >
                {initials}
              </span>
              <div>
                <p className="text-sm font-medium">{customer.name}</p>
                <p className="text-xs text-[#6b7280]">{customer.email}</p>
              </div>
            </div>
            <dl className="mt-3">
              <Row label="Customer ID">#{customer.customerId}</Row>
              <Row label="Total Orders">{customer.totalOrders}</Row>
              <Row label="Member Since">{customer.memberSince}</Row>
            </dl>
          </section>

          <section className={cardClass}>
            <h2 className="text-base font-semibold">Delivery Address</h2>
            <p className="mt-3 text-sm">{order.address.line}</p>
            <p className="text-sm text-[#454545]">{order.address.phone}</p>
          </section>

          <section className={cardClass}>
            <h2 className="text-base font-semibold">Payment Details</h2>
            <dl className="mt-3">
              <Row label="Method">{PAYMENT_LABELS[order.payment.method]}</Row>
              <Row label="Payment Status">
                <StatusBadge status={order.payment.status} />
              </Row>
              <Row label="Subtotal">{formatNpr(orderSubtotal(order))}</Row>
              <Row label="Delivery Fee">{formatNpr(order.deliveryFee)}</Row>
              <Row label="Discount">- {formatNpr(order.discount)}</Row>
              <div className="mt-2 border-t border-[#eeeeee] pt-2">
                <Row label="Total">{formatNpr(orderTotal(order))}</Row>
              </div>
            </dl>
          </section>

          <section className={cardClass}>
            <h2 className="text-base font-semibold">Shipping Details</h2>
            <dl className="mt-3">
              <Row label="Tracking ID">{order.trackingId || "Not added yet"}</Row>
            </dl>
          </section>
        </div>
      </div>

      {statusOpen && (
        <OrderStatusDialog
          order={order}
          allowed={allowed}
          onSave={handleSave}
          onCancel={() => setStatusOpen(false)}
        />
      )}

      <ConfirmDialog
        open={cancelOpen}
        title="Cancel this order?"
        message={`Order #${order.id} will be marked as Cancelled. This cannot be undone. This is a demo action.`}
        confirmLabel="Yes, cancel order"
        danger
        onConfirm={handleCancel}
        onCancel={() => setCancelOpen(false)}
      />
    </div>
  );
}
