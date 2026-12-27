import { useState } from "react";
import { useAdminData } from "../../context/AdminDataContext";

const TABS = ["Account", "Store Settings", "Appearance", "Language"];

function Toggle({ id, label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p id={`${id}-label`} className="text-sm font-medium">
          {label}
        </p>
        <p className="text-sm text-[#454545]">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={`${id}-label`}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
          checked ? "bg-brand" : "bg-[#b2b2b2]"
        }`}
      >
        <span
          aria-hidden="true"
          className={`absolute top-0.5 size-5 rounded-full bg-white transition-all ${
            checked ? "left-[22px]" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}

export default function AdminSettings() {
  const { adminSettings, updateAdminSettings } = useAdminData();

  const [tab, setTab] = useState("Account");
  const [form, setForm] = useState(adminSettings);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");

  const set = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
    setNotice("");
  };

  const handleSave = (e) => {
    e.preventDefault();
    const next = {};
    const name = form.storeName.trim();
    if (!name) next.storeName = "Enter the store name.";
    else if (name.length > 40) next.storeName = "The store name must be 40 characters or fewer.";

    setErrors(next);
    if (Object.keys(next).length > 0) {
      setTab("Store Settings"); // the only tab with a field that can be invalid
      return;
    }
    updateAdminSettings({ ...form, storeName: name });
    setForm((prev) => ({ ...prev, storeName: name }));
    setNotice("Changes Saved! Your settings were updated successfully.");
  };

  const handleCancel = () => {
    setForm(adminSettings);
    setErrors({});
    setNotice("");
  };

  const tabId = (name) => `settings-tab-${name.toLowerCase().replace(/\s+/g, "-")}`;
  const fieldClass = (hasError) =>
    `mt-2 h-11 w-full rounded-[10px] border bg-white px-4 text-sm outline-none focus:outline-2 focus:outline-offset-2 focus:outline-brand ${
      hasError ? "border-[#b3261e]" : "border-[#454545]"
    }`;

  return (
    <div>
      <h1 className="text-[28px] font-semibold">Settings</h1>
      <p className="mt-1 text-sm text-[#454545]">
        Manage your store preferences and account settings
      </p>
      <p className="mt-1 text-xs text-[#6b7280]">
        Demo only: changes are kept in the browser and reset when you refresh.
      </p>

      {notice && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-[#0e630b] bg-[#e6f8ea] px-4 py-3 text-sm text-[#0e630b]"
        >
          {notice}
        </p>
      )}

      <div className="mt-6 grid gap-6 md:grid-cols-[220px_1fr]">
        <div
          role="tablist"
          aria-label="Settings sections"
          aria-orientation="vertical"
          className="flex gap-2 overflow-x-auto md:flex-col"
        >
          {TABS.map((name) => (
            <button
              key={name}
              id={tabId(name)}
              role="tab"
              type="button"
              aria-selected={tab === name}
              aria-controls="settings-panel"
              onClick={() => setTab(name)}
              className={`whitespace-nowrap rounded-[10px] px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                tab === name ? "bg-[#e9dfd5]" : "hover:bg-[#f3eeea]"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <form
          id="settings-panel"
          role="tabpanel"
          aria-labelledby={tabId(tab)}
          onSubmit={handleSave}
          noValidate
          className="rounded-[10px] border border-[#b2b2b2] bg-white p-6"
        >
          <h2 className="text-lg font-semibold">
            {tab === "Account" ? "Account Settings" : tab}
          </h2>

          {tab === "Account" && (
            <div className="mt-2 divide-y divide-[#eeeeee]">
              <Toggle
                id="profile-visible"
                label="Profile visibility"
                description="Allow customers to view your profile"
                checked={form.profileVisible}
                onChange={(value) => set("profileVisible", value)}
              />
              <Toggle
                id="email-notifications"
                label="Email notifications"
                description="Receive email updates"
                checked={form.emailNotifications}
                onChange={(value) => set("emailNotifications", value)}
              />
            </div>
          )}

          {tab === "Store Settings" && (
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="store-name" className="block text-sm font-medium">
                  Store Name
                </label>
                <input
                  id="store-name"
                  type="text"
                  value={form.storeName}
                  onChange={(e) => set("storeName", e.target.value)}
                  aria-invalid={Boolean(errors.storeName)}
                  aria-describedby={errors.storeName ? "store-name-error" : undefined}
                  className={fieldClass(errors.storeName)}
                />
                {errors.storeName && (
                  <p id="store-name-error" className="mt-1.5 text-xs text-[#b3261e]">
                    {errors.storeName}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="currency" className="block text-sm font-medium">
                  Currency
                </label>
                <select
                  id="currency"
                  value={form.currency}
                  disabled
                  aria-describedby="currency-hint"
                  className={`${fieldClass(false)} cursor-not-allowed bg-[#f3eeea]`}
                >
                  <option value="NPR">NPR (Nepalese Rupee)</option>
                </select>
                <p id="currency-hint" className="mt-1.5 text-xs text-[#6b7280]">
                  All prices in WASTRA are shown in Nepalese Rupees.
                </p>
              </div>
            </div>
          )}

          {tab === "Appearance" && (
            <p className="mt-4 text-sm text-[#454545]">
              There are no appearance options yet. WASTRA uses the brand colors
              and fonts chosen by the team. Theme options can be added later.
            </p>
          )}

          {tab === "Language" && (
            <div className="mt-4 max-w-sm">
              <label htmlFor="language" className="block text-sm font-medium">
                Language
              </label>
              <select
                id="language"
                value={form.language}
                onChange={(e) => set("language", e.target.value)}
                aria-describedby="language-hint"
                className={fieldClass(false)}
              >
                <option value="English">English</option>
                <option value="Nepali" disabled>
                  Nepali (coming later)
                </option>
              </select>
              <p id="language-hint" className="mt-1.5 text-xs text-[#6b7280]">
                Only English is available in this version.
              </p>
            </div>
          )}

          <div className="mt-8 flex justify-end gap-3 border-t border-[#eeeeee] pt-5">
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
      </div>
    </div>
  );
}
