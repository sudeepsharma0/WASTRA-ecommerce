export default function AddressCard({
  address,
  onEdit,
  onDelete,
  onSetDefault,
}) {
  return (
    <article className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-stone-800">{address.fullName}</h3>

            {address.isDefault && (
              <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                Default Address
              </span>
            )}
          </div>

          <p className="mt-2 text-sm text-stone-600">{address.phone}</p>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            {address.streetAddress}, {address.area}, {address.city}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onEdit(address)}
            className="rounded-lg border border-stone-300 px-3 py-2 text-sm font-medium text-stone-700 transition hover:border-brand hover:text-brand"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete(address.id)}
            className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      </div>

      {!address.isDefault && (
        <button
          type="button"
          onClick={() => onSetDefault(address.id)}
          className="mt-5 text-sm font-medium text-brand underline-offset-4 hover:underline"
        >
          Set as default address
        </button>
      )}
    </article>
  );
}
