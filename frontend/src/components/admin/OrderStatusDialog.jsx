import { useEffect, useRef, useState } from "react";

// Pop-up form for changing an order's status. The parent renders it only
// while it is open, so the fields always start fresh.
export default function OrderStatusDialog({ order, allowed, onSave, onCancel }) {
  const ref = useRef(null);
  const [status, setStatus] = useState(allowed[0]);
  const [trackingId, setTrackingId] = useState(order.trackingId ?? "");
  const [note, setNote] = useState("");

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ status, trackingId: trackingId.trim(), note: note.trim() });
  };

  const fieldClass =
    "mt-2 w-full rounded-[10px] border border-[#454545] bg-white px-4 text-sm outline-none focus:outline-2 focus:outline-offset-2 focus:outline-brand";

  return (
    <dialog
      ref={ref}
      onClose={onCancel}
      onClick={(e) => {
        if (e.target === ref.current) onCancel();
      }}
      className="m-auto w-[min(92vw,460px)] rounded-2xl border-0 p-0 backdrop:bg-black/40"
    >
      <form onSubmit={handleSubmit} className="p-6">
        <h2 className="text-lg font-semibold">Update Order Status</h2>
        <p className="mt-1 text-sm text-[#454545]">
          Order #{order.id} · {order.placedOn}
        </p>

        <div className="mt-5">
          <label htmlFor="new-status" className="block text-sm font-medium">
            New Status *
          </label>
          <select
            id="new-status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={`${fieldClass} h-11`}
          >
            {allowed.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {status !== "Cancelled" && (
          <div className="mt-4">
            <label htmlFor="tracking-id" className="block text-sm font-medium">
              Tracking ID (optional)
            </label>
            <input
              id="tracking-id"
              type="text"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              placeholder="Enter Tracking ID (optional)"
              className={`${fieldClass} h-11`}
            />
          </div>
        )}

        <div className="mt-4">
          <label htmlFor="status-note" className="block text-sm font-medium">
            Note (optional)
          </label>
          <textarea
            id="status-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            placeholder="Add a note about this update"
            className={`${fieldClass} py-3`}
          />
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-[#454545] px-4 py-2 text-sm font-medium hover:bg-[#f3eeea]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark"
          >
            Update Status
          </button>
        </div>
      </form>
    </dialog>
  );
}
