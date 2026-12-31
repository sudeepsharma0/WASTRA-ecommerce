import { UserRound, Pencil } from "lucide-react";

export default function ProfileCard({ customer, onEdit }) {
  const initials = customer.name
    ? customer.name
        .trim()
        .split(/\s+/)
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : null;

  return (
    <section className="border-b border-sand pb-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-5">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-sand bg-cream">
            {initials ? (
              <span className="font-heading text-2xl text-brand-dark">
                {initials}
              </span>
            ) : (
              <UserRound size={30} strokeWidth={1.3} className="text-brand" />
            )}
          </div>

          <div className="min-w-0">
            <p className="mb-1 text-xs uppercase tracking-[0.18em] text-terracotta">
              Personal account
            </p>

            <h2 className="font-heading text-2xl font-medium text-brand-dark sm:text-3xl">
              {customer.name || "Your Profile"}
            </h2>

            <p className="mt-2 break-all text-sm text-text">
              {customer.email || "Email address not added"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onEdit}
          className="inline-flex w-fit items-center gap-2 border border-brand px-5 py-3 text-sm text-brand-dark transition hover:bg-brand hover:text-white"
        >
          <Pencil size={15} strokeWidth={1.7} />
          Edit Profile
        </button>
      </div>
    </section>
  );
}
