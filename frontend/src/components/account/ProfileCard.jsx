export default function ProfileCard({ customer, onEdit }) {
  const initials = customer.name
    ? customer.name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "CU";

  return (
    <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-brand text-2xl font-semibold text-white">
            {initials}
          </div>

          <div>
            <p className="text-sm text-stone-500">Customer Profile</p>

            <h2 className="mt-1 font-heading text-2xl font-semibold text-stone-800">
              {customer.name || "Customer Name"}
            </h2>

            <p className="mt-1 text-sm text-stone-500">
              {customer.email || "customer@example.com"}
            </p>

            <p className="mt-1 text-sm text-stone-500">
              {customer.phone || "Phone number not added"}
            </p>
          </div>
        </div>

        <button
          onClick={onEdit}
          className="rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-dark"
        >
          Edit Profile
        </button>
      </div>
    </section>
  );
}
