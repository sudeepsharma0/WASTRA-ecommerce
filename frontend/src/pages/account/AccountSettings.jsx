import { useState } from "react";
import AccountSidebar from "../../components/account/AccountSidebar";
import { getAccountData, saveAccountData } from "../../data/accountData";

export default function AccountSettings() {
  const [settings, setSettings] = useState(() => getAccountData());

  const [personalMessage, setPersonalMessage] = useState("");
  const [preferencesMessage, setPreferencesMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState({
    current: false,
    newPassword: false,
    confirmPassword: false,
  });

  const passwordMismatch =
    passwords.confirmPassword.length > 0 &&
    passwords.newPassword !== passwords.confirmPassword;

  const passwordTooShort =
    passwords.newPassword.length > 0 && passwords.newPassword.length < 8;

  const passwordMatch =
    passwords.newPassword.length >= 8 &&
    passwords.confirmPassword.length > 0 &&
    passwords.newPassword === passwords.confirmPassword;

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: value,
    }));

    setPersonalMessage("");
  };

  const handlePreferenceChange = (e) => {
    const { name, checked } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: checked,
    }));

    setPreferencesMessage("");
  };

  const handlePersonalSave = (e) => {
    e.preventDefault();

    const updatedData = saveAccountData({
      name: settings.name,
      email: settings.email,
      phone: settings.phone,
    });

    setSettings(updatedData);
    setPersonalMessage("Personal information updated successfully.");
  };

  const handlePreferencesSave = (e) => {
    e.preventDefault();

    const updatedData = saveAccountData({
      emailNotifications: settings.emailNotifications,
      orderUpdates: settings.orderUpdates,
      promotionalOffers: settings.promotionalOffers,
    });

    setSettings(updatedData);
    setPreferencesMessage("Notification preferences saved successfully.");
  };

  const handlePasswordInput = (e) => {
    const { name, value } = e.target;

    setPasswords((prev) => ({
      ...prev,
      [name]: value,
    }));

    setPasswordMessage("");
  };

  const togglePasswordVisibility = (field) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handlePasswordSave = (e) => {
    e.preventDefault();

    if (!passwords.current) {
      setPasswordMessage("Please enter your current password.");
      return;
    }

    if (passwords.newPassword.length < 8) {
      setPasswordMessage(
        "Your new password must contain at least 8 characters.",
      );
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setPasswordMessage("Your new passwords do not match.");
      return;
    }

    setPasswordMessage("Password updated successfully (frontend demo only).");

    setPasswords({
      current: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const renderMessage = (message, type = "success") => {
    if (!message) return null;

    const styles =
      type === "error"
        ? "border-red-200 bg-red-50 text-red-700"
        : "border-green-200 bg-green-50 text-green-700";

    return (
      <p
        role="status"
        aria-live="polite"
        className={`mt-4 rounded-lg border p-3 text-sm ${styles}`}
      >
        {message}
      </p>
    );
  };

  const passwordFields = [
    { label: "Current Password", name: "current" },
    { label: "New Password", name: "newPassword" },
    { label: "Confirm New Password", name: "confirmPassword" },
  ];

  return (
    <div className="min-h-screen bg-cream px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-medium text-brand">WASTRA / My Account</p>

          <h1 className="mt-2 font-heading text-3xl font-bold text-stone-800">
            Account Settings
          </h1>

          <p className="mt-2 text-sm text-stone-500">
            Manage your personal information, password and preferences.
          </p>
        </div>

        <div className="flex flex-col gap-8 md:flex-row">
          <AccountSidebar />

          <main className="min-w-0 flex-1 space-y-6">
            {/* Personal Information */}
            <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="font-heading text-xl font-semibold text-stone-800">
                Personal Information
              </h2>

              <p className="mt-1 text-sm text-stone-500">
                Update your basic account information.
              </p>

              <form onSubmit={handlePersonalSave} className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  {[
                    { label: "Full Name", name: "name", type: "text" },
                    { label: "Email Address", name: "email", type: "email" },
                    { label: "Phone Number", name: "phone", type: "tel" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="mb-2 block text-sm font-medium text-stone-700">
                        {field.label}
                      </label>

                      <input
                        type={field.type}
                        name={field.name}
                        value={settings[field.name] || ""}
                        onChange={handlePersonalChange}
                        required={field.name !== "phone"}
                        className="w-full rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                      />
                    </div>
                  ))}
                </div>

                <button
                  type="submit"
                  className="rounded-lg bg-brand px-6 py-3 text-sm font-medium text-white transition hover:bg-brand-dark"
                >
                  Save Changes
                </button>

                {renderMessage(personalMessage)}
              </form>
            </section>

            {/* Change Password */}
            <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="font-heading text-xl font-semibold text-stone-800">
                Change Password
              </h2>

              <p className="mt-1 text-sm text-stone-500">
                Choose a strong password for your account.
              </p>

              <form onSubmit={handlePasswordSave} className="mt-6 space-y-4">
                {passwordFields.map((field) => (
                  <div key={field.name}>
                    <label className="mb-2 block text-sm font-medium text-stone-700">
                      {field.label}
                    </label>

                    <div className="relative sm:max-w-lg">
                      <input
                        type={showPassword[field.name] ? "text" : "password"}
                        name={field.name}
                        value={passwords[field.name]}
                        onChange={handlePasswordInput}
                        required
                        className="w-full rounded-lg border border-stone-300 px-4 py-3 pr-14 outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                      />

                      <button
                        type="button"
                        onClick={() => togglePasswordVisibility(field.name)}
                        aria-label={
                          showPassword[field.name]
                            ? "Hide password"
                            : "Show password"
                        }
                        className="absolute inset-y-0 right-0 flex items-center px-4 text-sm text-stone-500 hover:text-brand"
                      >
                        {showPassword[field.name] ? "Hide" : "Show"}
                      </button>
                    </div>

                    {field.name === "newPassword" && passwordTooShort && (
                      <p className="mt-2 text-sm text-red-600">
                        Password must contain at least 8 characters.
                      </p>
                    )}

                    {field.name === "confirmPassword" && passwordMismatch && (
                      <p className="mt-2 text-sm text-red-600">
                        Passwords do not match.
                      </p>
                    )}

                    {field.name === "confirmPassword" && passwordMatch && (
                      <p className="mt-2 text-sm text-green-700">
                        Passwords match.
                      </p>
                    )}
                  </div>
                ))}

                <button
                  type="submit"
                  className="rounded-lg border border-brand px-6 py-3 text-sm font-medium text-brand transition hover:bg-brand hover:text-white"
                >
                  Update Password
                </button>

                {renderMessage(
                  passwordMessage,
                  passwordMessage.startsWith("Password updated")
                    ? "success"
                    : "error",
                )}
              </form>
            </section>

            {/* Notification Preferences */}
            <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="font-heading text-xl font-semibold text-stone-800">
                Notification Preferences
              </h2>

              <p className="mt-1 text-sm text-stone-500">
                Choose which updates you want to receive.
              </p>

              <form onSubmit={handlePreferencesSave} className="mt-6">
                <div className="space-y-5">
                  {[
                    {
                      name: "emailNotifications",
                      title: "Email Notifications",
                      description: "Receive important account notifications.",
                    },
                    {
                      name: "orderUpdates",
                      title: "Order Updates",
                      description:
                        "Get updates about your orders and deliveries.",
                    },
                    {
                      name: "promotionalOffers",
                      title: "Promotional Offers",
                      description:
                        "Receive news about discounts and special offers.",
                    },
                  ].map((item) => (
                    <label
                      key={item.name}
                      className="flex cursor-pointer items-start justify-between gap-4 border-b border-stone-100 pb-4 last:border-0 last:pb-0"
                    >
                      <div>
                        <p className="font-medium text-stone-800">
                          {item.title}
                        </p>

                        <p className="mt-1 text-sm text-stone-500">
                          {item.description}
                        </p>
                      </div>

                      <input
                        type="checkbox"
                        name={item.name}
                        checked={Boolean(settings[item.name])}
                        onChange={handlePreferenceChange}
                        className="mt-1 h-5 w-5 accent-brand"
                      />
                    </label>
                  ))}
                </div>

                <button
                  type="submit"
                  className="mt-6 rounded-lg bg-brand px-6 py-3 text-sm font-medium text-white transition hover:bg-brand-dark"
                >
                  Save Preferences
                </button>

                {renderMessage(preferencesMessage)}
              </form>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
