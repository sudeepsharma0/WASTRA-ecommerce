import { useEffect, useRef, useState } from "react";

// Demo only: the passwords are checked here and then thrown away. Nothing is
// saved or sent anywhere until the real backend exists.
export default function ChangePasswordDialog({ onSave, onCancel }) {
  const ref = useRef(null);
  const [form, setForm] = useState({ current: "", next: "", confirm: "" });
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
    if (!form.current) next.current = "Enter your current password.";
    if (form.next.length < 8) next.next = "The new password must be at least 8 characters.";
    else if (form.next === form.current) next.next = "Choose a password different from the current one.";
    if (form.confirm !== form.next) next.confirm = "The passwords do not match.";
    setErrors(next);
    if (Object.keys(next).length === 0) onSave();
  };

  const fields = [
    ["current", "Current Password", "current-password"],
    ["next", "New Password", "new-password"],
    ["confirm", "Confirm New Password", "new-password"],
  ];

  return (
    <dialog
      ref={ref}
      onClose={onCancel}
      onClick={(e) => {
        if (e.target === ref.current) onCancel();
      }}
      className="m-auto w-[min(92vw,440px)] rounded-2xl border-0 p-0 backdrop:bg-black/40"
    >
      <form onSubmit={handleSubmit} noValidate className="p-6">
        <h2 className="text-lg font-semibold">Change Password</h2>

        {fields.map(([name, label, autoComplete]) => (
          <div key={name} className="mt-4">
            <label htmlFor={`pw-${name}`} className="block text-sm font-medium">
              {label}
            </label>
            <input
              id={`pw-${name}`}
              name={name}
              type="password"
              autoComplete={autoComplete}
              value={form[name]}
              onChange={change}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `pw-${name}-error` : undefined}
              className={`mt-2 h-11 w-full rounded-[10px] border bg-white px-4 text-sm outline-none focus:outline-2 focus:outline-offset-2 focus:outline-brand ${
                errors[name] ? "border-[#b3261e]" : "border-[#454545]"
              }`}
            />
            {errors[name] && (
              <p id={`pw-${name}-error`} className="mt-1.5 text-xs text-[#b3261e]">
                {errors[name]}
              </p>
            )}
          </div>
        ))}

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
            Update Password
          </button>
        </div>
      </form>
    </dialog>
  );
}
