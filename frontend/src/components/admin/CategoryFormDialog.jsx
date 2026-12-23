import { useEffect, useRef, useState } from "react";

// Add / edit form shown in a pop-up. The parent renders this component only
// while the form is open, so the fields always start with fresh values.
export default function CategoryFormDialog({
  category,
  existingNames,
  onSave,
  onCancel,
}) {
  const ref = useRef(null);
  const [name, setName] = useState(category?.name ?? "");
  const [description, setDescription] = useState(category?.description ?? "");
  const [status, setStatus] = useState(category?.status ?? "Active");
  const [error, setError] = useState("");

  const editing = Boolean(category);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Enter a category name.");
      return;
    }
    const duplicate = existingNames.some(
      (n) => n.toLowerCase() === trimmed.toLowerCase()
    );
    if (duplicate) {
      setError("A category with this name already exists.");
      return;
    }
    onSave({ name: trimmed, description: description.trim(), status });
  };

  return (
    <dialog
      ref={ref}
      onClose={onCancel}
      onClick={(e) => {
        if (e.target === ref.current) onCancel();
      }}
      className="m-auto w-[min(92vw,460px)] rounded-2xl border-0 p-0 backdrop:bg-black/40"
    >
      <form onSubmit={handleSubmit} noValidate className="p-6">
        <h2 className="text-lg font-semibold">
          {editing ? "Edit Category" : "Add New Category"}
        </h2>

        <div className="mt-5">
          <label htmlFor="category-name" className="block text-sm font-medium">
            Category Name *
          </label>
          <input
            id="category-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            placeholder="e.g. Shirts"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "category-name-error" : undefined}
            className={`mt-2 h-11 w-full rounded-[10px] border bg-white px-4 text-sm outline-none focus:outline-2 focus:outline-offset-2 focus:outline-brand ${
              error ? "border-[#b3261e]" : "border-[#454545]"
            }`}
          />
          {error && (
            <p id="category-name-error" className="mt-1.5 text-xs text-[#b3261e]">
              {error}
            </p>
          )}
        </div>

        <div className="mt-4">
          <label htmlFor="category-description" className="block text-sm font-medium">
            Description (Optional)
          </label>
          <textarea
            id="category-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Add a short description (optional)..."
            className="mt-2 w-full rounded-[10px] border border-[#454545] bg-white px-4 py-3 text-sm outline-none focus:outline-2 focus:outline-offset-2 focus:outline-brand"
          />
        </div>

        <fieldset className="mt-4">
          <legend className="text-sm font-medium">Status</legend>
          <div className="mt-2 flex gap-6 text-sm">
            {["Active", "Inactive"].map((option) => (
              <label key={option} className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="category-status"
                  value={option}
                  checked={status === option}
                  onChange={() => setStatus(option)}
                  className="size-4 accent-brand"
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>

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
            {editing ? "Save Changes" : "Add Category"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
