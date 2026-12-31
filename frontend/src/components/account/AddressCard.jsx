
import { MapPin, Pencil, Trash2, Check } from "lucide-react";

export default function AddressCard({
  address,
  onEdit,
  onDelete,
  onSetDefault,
}) {
  return (
    <article
      className={`border p-5 sm:p-6 ${
        address.isDefault
          ? "border-brand bg-cream/50"
          : "border-sand bg-white"
      }`}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-sand bg-white">
            <MapPin size={19} strokeWidth={1.5} className="text-brand" />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-heading text-lg text-brand-dark">
                {address.fullName}
              </h3>

              {address.isDefault && (
                <span className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-brand">
                  <Check size={13} />
                  Default
                </span>
              )}
            </div>

            <p className="mt-2 text-sm text-text">
              {address.phone}
            </p>

            <p className="mt-3 max-w-xl text-sm leading-7 text-text">
              {[
                address.streetAddress,
                address.area,
                address.city,
              ]
                .filter(Boolean)
                .join(", ")}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-4 sm:justify-end">
          <button
            type="button"
            onClick={() => onEdit(address)}
            className="inline-flex items-center gap-1.5 text-sm text-brand-dark transition hover:text-terracotta"
          >
            <Pencil size={14} />
            Edit
          </button>

          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  "Are you sure you want to delete this address?"
                )
              ) {
                onDelete(address.id);
              }
            }}
            className="inline-flex items-center gap-1.5 text-sm text-red-600 transition hover:text-red-800"
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      </div>

      {!address.isDefault && (
        <div className="mt-5 border-t border-sand pt-4 sm:ml-14">
          <button
            type="button"
            onClick={() => onSetDefault(address.id)}
            className="text-sm font-medium text-brand underline-offset-4 transition hover:underline"
          >
            Set as default delivery address
          </button>
        </div>
      )}
    </article>
  );
}
