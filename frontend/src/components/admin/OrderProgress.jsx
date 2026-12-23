const STEPS = [
  ["placed", "Order Placed"],
  ["confirmed", "Confirmed"],
  ["shipping", "Shipping"],
  ["delivered", "Delivered"],
];

export default function OrderProgress({ order }) {
  const timeOf = (step) => order.history.find((h) => h.step === step)?.time;
  const cancelledAt = timeOf("cancelled");

  return (
    <div>
      <ol className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {STEPS.map(([key, label]) => {
          const time = timeOf(key);
          const done = Boolean(time);
          return (
            <li key={key}>
              <span
                aria-hidden="true"
                className={`flex size-7 items-center justify-center rounded-full border text-sm ${
                  done
                    ? "border-brand bg-brand text-white"
                    : "border-[#b2b2b2] bg-white text-transparent"
                }`}
              >
                ✓
              </span>
              <p className="mt-2 text-sm font-medium">
                {label}
                <span className="sr-only">{done ? " (completed)" : " (not yet)"}</span>
              </p>
              <p className="text-xs text-[#6b7280]">{time ?? "Waiting"}</p>
            </li>
          );
        })}
      </ol>

      {cancelledAt && (
        <p className="mt-4 rounded-lg border border-[#a50808] bg-[#fff1f1] px-4 py-3 text-sm text-[#a50808]">
          This order was cancelled on {cancelledAt}.
        </p>
      )}
    </div>
  );
}
