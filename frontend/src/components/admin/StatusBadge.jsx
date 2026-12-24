const STYLES = {
  Delivered: "bg-[#b2eebe] text-[#0e630b]",
  Processing: "bg-[#c5cbff] text-[#07215f]",
  Shipped: "bg-[#e6a6ff] text-[#2d0434]",
  Pending: "bg-[#ffdeb0] text-[#ee7621]",
  Paid: "bg-[#b2eebe] text-[#0e630b]",
  "Low Stock": "bg-[#ffd3d3] text-[#a50808]",
  "In Stock": "bg-[#b2eebe] text-[#0e630b]",
  "Out of Stock": "bg-[#a50808] text-white",
  Cancelled: "bg-[#ffd3d3] text-[#a50808]",
  Approved: "bg-[#b2eebe] text-[#0e630b]",
  Active: "bg-[#b2eebe] text-[#0e630b]",
  Rejected: "bg-[#ffd3d3] text-[#a50808]",
  Inactive: "bg-[#e5e7eb] text-[#374151]",
  Blocked: "bg-[#ffd3d3] text-[#a50808]",
  Suspended: "bg-[#e6a6ff] text-[#2d0434]",
};

export default function StatusBadge({ status }) {
  const style = STYLES[status] ?? "bg-gray-200 text-black";
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-[20px] px-2.5 py-1 text-xs font-medium ${style}`}
    >
      {status}
    </span>
  );
}
