import { useEffect, useRef, useState } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Add / edit customer form in a pop-up. The parent renders it only while it
// is open, so the fields always start with fresh values.
export default function CustomerFormDialog({
  customer,
  existingEmails,
  onSave,
  onCancel,
}) {
  const ref = useRef(null);
  const editing = Boolean(customer);

  const [form, setForm] = useState({
    name: customer?.name ?? "",
    email: customer?.email ?? "",
    phone: customer?.phone ?? "",
    gender: customer?.gender ?? "",
    address: customer?.address ?? "",
    notes: customer?.notes ?? "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const change = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    const email = form.email.trim();

    if (!form.name.trim()) next.name = "Enter the full name.";
    if (!email) next.email = "Enter an email address.";
    else if (!EMAIL_PATTERN.test(email)) next.email = "Enter a valid email address.";
    else if (existingEmails.some((x) => x.toLowerCase() === email.toLowerCase()))
      next.email = "A customer with this email already exists.";
    if (!/^\d{10}$/.test(form.phone.trim())) next.phone = "Enter a 10-digit phone number.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onSave({
      name: form.name.trim(),
      email,
      phone: form.phone.trim(),
      gender: form.gender,
      address: form.address.trim(),
      notes: form.notes.trim(),
    });
  };

  const inputClass = (field) =>
    `mt-2 h-11 w-full rounded-[10px] border bg-white px-4 text-sm outline-none focus:outline-2 focus:outline-offset-2 focus:outline-brand ${
      errors[field] ? "border-[#b3261e]" : "border-[#454545]"
    }`;

  const Error = ({ field }) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-1.5 text-xs text-[#b3261e]">
        {errors[field]}
      </p>
    ) : null;

  return (
    <dialog
      ref={ref}
      onClose={onCancel}
      onClick={(e) => {
        if (e.target === ref.current) onCancel();
      }}
      className="m-auto w-[min(92vw,500px)] rounded-2xl border-0 p-0 backdrop:bg-black/40"
    >
      <form onSubmit={handleSubmit} noValidate className="max-h-[90vh] overflow-y-auto p-6">
        <h2 className="text-lg font-semibold">
          {editing ? "Edit Customer" : "Add Customer"}
        </h2>

        <div className="mt-5">
          <label htmlFor="cust-name" className="block text-sm font-medium">Full Name *</label>
          <input id="cust-name" name="name" type="text" value={form.name} onChange={change}
            placeholder="Enter your full name" aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined} className={inputClass("name")} />
          <Error field="name" />
        </div>

        <div className="mt-4">
          <label htmlFor="cust-email" className="block text-sm font-medium">Email *</label>
          <input id="cust-email" name="email" type="email" value={form.email} onChange={change}
            placeholder="Enter email address" aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined} className={inputClass("email")} />
          <Error field="email" />
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cust-phone" className="block text-sm font-medium">Phone Number *</label>
            <input id="cust-phone" name="phone" type="tel" value={form.phone} onChange={change}
              placeholder="Enter phone number" aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined} className={inputClass("phone")} />
            <Error field="phone" />
          </div>
          <div>
            <label htmlFor="cust-gender" className="block text-sm font-medium">Gender (optional)</label>
            <select id="cust-gender" name="gender" value={form.gender} onChange={change}
              className={inputClass("gender")}>
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="cust-address" className="block text-sm font-medium">Address (optional)</label>
          <input id="cust-address" name="address" type="text" value={form.address} onChange={change}
            placeholder="Enter full address" className={inputClass("address")} />
        </div>

        <div className="mt-4">
          <label htmlFor="cust-notes" className="block text-sm font-medium">Notes (optional)</label>
          <textarea id="cust-notes" name="notes" rows={3} value={form.notes} onChange={change}
            placeholder="Add an internal note.."
            className="mt-2 w-full rounded-[10px] border border-[#454545] bg-white px-4 py-3 text-sm outline-none focus:outline-2 focus:outline-offset-2 focus:outline-brand" />
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onCancel}
            className="rounded-lg border border-[#454545] px-4 py-2 text-sm font-medium hover:bg-[#f3eeea]">
            Cancel
          </button>
          <button type="submit"
            className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark">
            Save Customer
          </button>
        </div>
      </form>
    </dialog>
  );
}
