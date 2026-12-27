import { useState } from "react";
import ChangePasswordDialog from "../../components/admin/ChangePasswordDialog";
import { useAdminData } from "../../context/AdminDataContext";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AdminProfile() {
  const { adminProfile, updateAdminProfile } = useAdminData();

  const [form, setForm] = useState({
    name: adminProfile.name,
    email: adminProfile.email,
    phone: adminProfile.phone,
  });
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");
  const [passwordOpen, setPasswordOpen] = useState(false);

  const initials = adminProfile.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const change = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setNotice("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Enter your full name.";
    if (!form.email.trim()) next.email = "Enter your email address.";
    else if (!EMAIL_PATTERN.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (!/^\d{10}$/.test(form.phone.trim())) next.phone = "Enter a 10-digit phone number.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    updateAdminProfile({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    });
    setNotice("Changes Saved! Your information was updated successfully.");
  };

  const handleCancel = () => {
    setForm({ name: adminProfile.name, email: adminProfile.email, phone: adminProfile.phone });
    setErrors({});
    setNotice("");
  };

  const inputClass = (field) =>
    `mt-2 h-11 w-full rounded-[10px] border bg-white px-4 text-sm outline-none focus:outline-2 focus:outline-offset-2 focus:outline-brand ${
      errors[field] ? "border-[#b3261e]" : "border-[#454545]"
    }`;

  const fields = [
    ["name", "Full Name", "text", "name"],
    ["email", "Email", "email", "email"],
    ["phone", "Phone", "tel", "tel"],
  ];

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold">Admin Profile</h1>
          <p className="mt-1 text-sm text-[#454545]">Manage your account information</p>
          <p className="mt-1 text-xs text-[#6b7280]">
            Demo only: changes are kept in the browser and reset when you refresh.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPasswordOpen(true)}
          className="rounded-lg border border-brand px-5 py-2.5 text-sm font-medium text-brand hover:bg-brand hover:text-white"
        >
          Change Password
        </button>
      </div>

      {notice && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-[#0e630b] bg-[#e6f8ea] px-4 py-3 text-sm text-[#0e630b]"
        >
          {notice}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 max-w-3xl rounded-[10px] border border-[#b2b2b2] bg-white p-6"
      >
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="flex size-16 items-center justify-center rounded-full bg-[#4b2e2b] text-xl font-medium text-white"
          >
            {initials}
          </span>
          <div>
            <p className="text-lg font-semibold">{adminProfile.name}</p>
            <p className="text-sm text-[#454545]">{adminProfile.role}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {fields.map(([name, label, type, autoComplete]) => (
            <div key={name}>
              <label htmlFor={`admin-${name}`} className="block text-sm font-medium">
                {label}
              </label>
              <input
                id={`admin-${name}`}
                name={name}
                type={type}
                autoComplete={autoComplete}
                value={form[name]}
                onChange={change}
                aria-invalid={Boolean(errors[name])}
                aria-describedby={errors[name] ? `admin-${name}-error` : undefined}
                className={inputClass(name)}
              />
              {errors[name] && (
                <p id={`admin-${name}-error`} className="mt-1.5 text-xs text-[#b3261e]">
                  {errors[name]}
                </p>
              )}
            </div>
          ))}

          <div>
            <label htmlFor="admin-role" className="block text-sm font-medium">
              Role
            </label>
            <input
              id="admin-role"
              type="text"
              value={adminProfile.role}
              readOnly
              aria-readonly="true"
              className="mt-2 h-11 w-full cursor-not-allowed rounded-[10px] border border-[#b2b2b2] bg-[#f3eeea] px-4 text-sm"
            />
          </div>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-lg border border-[#454545] px-5 py-2.5 text-sm font-medium hover:bg-[#f3eeea]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-dark"
          >
            Save Changes
          </button>
        </div>
      </form>

      {passwordOpen && (
        <ChangePasswordDialog
          onSave={() => {
            setPasswordOpen(false);
            setNotice("Changes Saved! Your password was updated (demo only, nothing was stored).");
          }}
          onCancel={() => setPasswordOpen(false)}
        />
      )}
    </div>
  );
}
