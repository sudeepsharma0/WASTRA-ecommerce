import { useState } from "react";
import { Eye, EyeOff, LockKeyhole, UserRound, Bell, Check } from "lucide-react";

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
    setPersonalMessage("Your personal information has been saved.");
  };

  const handlePreferencesSave = (e) => {
    e.preventDefault();

    const updatedData = saveAccountData({
      emailNotifications: settings.emailNotifications,
      orderUpdates: settings.orderUpdates,
      promotionalOffers: settings.promotionalOffers,
    });

    setSettings(updatedData);
    setPreferencesMessage("Your preferences have been saved.");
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

    setPasswordMessage(
      "Password validation passed. Actual password changes require backend authentication.",
    );

    setPasswords({
      current: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const renderMessage = (message, type = "success") => {
    if (!message) return null;

    return (
      <p
        role="status"
        aria-live="polite"
        className={`mt-5 border-l-2 px-3 py-2 text-sm ${
          type === "error"
            ? "border-red-500 bg-red-50 text-red-700"
            : "border-brand bg-cream text-brand-dark"
        }`}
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

  const notificationOptions = [
    {
      name: "emailNotifications",
      title: "Email Notifications",
      description: "Important information related to your account.",
    },
    {
      name: "orderUpdates",
      title: "Order Updates",
      description: "Updates about your purchases and deliveries.",
    },
    {
      name: "promotionalOffers",
      title: "Promotional Offers",
      description: "New collections, discounts and exclusive offers.",
    },
  ];

  const inputClass =
    "w-full border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-brand";

  return (
    <div className="min-h-screen bg-cream px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Page heading */}
        <div className="mb-9 border-b border-stone-200 pb-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            VASTRA / My Account
          </p>

          <h1 className="mt-3 font-heading text-3xl font-semibold text-brand-dark sm:text-4xl">
            Account Settings
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-text">
            Manage your personal details, security and communication
            preferences.
          </p>
        </div>

        <div className="flex flex-col gap-8 md:flex-row">
          <AccountSidebar />

          <main className="min-w-0 flex-1 space-y-8">
            {/* Personal Information */}
            <section className="border border-stone-200 bg-white">
              <div className="flex items-center gap-3 border-b border-stone-100 px-5 py-5 sm:px-7">
                <UserRound size={19} className="text-terracotta" />

                <div>
                  <h2 className="font-heading text-xl font-semibold text-brand-dark">
                    Personal Information
                  </h2>
                  <p className="mt-1 text-xs text-stone-500">
                    Your basic account details
                  </p>
                </div>
              </div>

              <form onSubmit={handlePersonalSave} className="p-5 sm:p-7">
                <div className="grid gap-6 sm:grid-cols-2">
                  {[
                    { label: "Full Name", name: "name", type: "text" },
                    { label: "Email Address", name: "email", type: "email" },
                    { label: "Phone Number", name: "phone", type: "tel" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-stone-600">
                        {field.label}
                      </label>

                      <input
                        type={field.type}
                        name={field.name}
                        value={settings[field.name] || ""}
                        onChange={handlePersonalChange}
                        required={field.name !== "phone"}
                        className={inputClass}
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-7 border-t border-stone-100 pt-5">
                  <button
                    type="submit"
                    className="bg-brand px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-brand-dark"
                  >
                    Save Changes
                  </button>

                  {renderMessage(personalMessage)}
                </div>
              </form>
            </section>

            {/* Password */}
            <section className="border border-stone-200 bg-white">
              <div className="flex items-center gap-3 border-b border-stone-100 px-5 py-5 sm:px-7">
                <LockKeyhole size={19} className="text-terracotta" />

                <div>
                  <h2 className="font-heading text-xl font-semibold text-brand-dark">
                    Password & Security
                  </h2>
                  <p className="mt-1 text-xs text-stone-500">
                    Manage your account password
                  </p>
                </div>
              </div>

              <form onSubmit={handlePasswordSave} className="p-5 sm:p-7">
                <div className="max-w-lg space-y-5">
                  {passwordFields.map((field) => (
                    <div key={field.name}>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-stone-600">
                        {field.label}
                      </label>

                      <div className="relative">
                        <input
                          type={showPassword[field.name] ? "text" : "password"}
                          name={field.name}
                          value={passwords[field.name]}
                          onChange={handlePasswordInput}
                          required
                          className={`${inputClass} pr-12`}
                        />

                        <button
                          type="button"
                          onClick={() => togglePasswordVisibility(field.name)}
                          aria-label={
                            showPassword[field.name]
                              ? "Hide password"
                              : "Show password"
                          }
                          className="absolute inset-y-0 right-0 flex items-center px-4 text-stone-400 transition hover:text-brand"
                        >
                          {showPassword[field.name] ? (
                            <EyeOff size={18} />
                          ) : (
                            <Eye size={18} />
                          )}
                        </button>
                      </div>

                      {field.name === "newPassword" && (
                        <p className="mt-2 text-xs text-stone-400">
                          Use at least 8 characters.
                        </p>
                      )}

                      {field.name === "newPassword" && passwordTooShort && (
                        <p className="mt-2 text-xs text-red-600">
                          Password must contain at least 8 characters.
                        </p>
                      )}

                      {field.name === "confirmPassword" && passwordMismatch && (
                        <p className="mt-2 text-xs text-red-600">
                          Passwords do not match.
                        </p>
                      )}

                      {field.name === "confirmPassword" && passwordMatch && (
                        <p className="mt-2 flex items-center gap-1 text-xs text-brand">
                          <Check size={14} />
                          Passwords match.
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-7 border-t border-stone-100 pt-5">
                  <button
                    type="submit"
                    className="border border-brand px-7 py-3 text-xs font-semibold uppercase tracking-wider text-brand transition hover:bg-brand hover:text-white"
                  >
                    Update Password
                  </button>

                  {renderMessage(
                    passwordMessage,
                    passwordMessage.startsWith("Password validation")
                      ? "success"
                      : "error",
                  )}
                </div>
              </form>
            </section>

            {/* Notification Preferences */}
            <section className="border border-stone-200 bg-white">
              <div className="flex items-center gap-3 border-b border-stone-100 px-5 py-5 sm:px-7">
                <Bell size={19} className="text-terracotta" />

                <div>
                  <h2 className="font-heading text-xl font-semibold text-brand-dark">
                    Notification Preferences
                  </h2>
                  <p className="mt-1 text-xs text-stone-500">
                    Choose what you would like to hear about
                  </p>
                </div>
              </div>

              <form onSubmit={handlePreferencesSave} className="p-5 sm:p-7">
                <div>
                  {notificationOptions.map((item) => (
                    <label
                      key={item.name}
                      className="flex cursor-pointer items-center justify-between gap-5 border-b border-stone-100 py-5 first:pt-0 last:border-0 last:pb-0"
                    >
                      <div>
                        <p className="text-sm font-medium text-brand-dark">
                          {item.title}
                        </p>

                        <p className="mt-1 text-xs leading-5 text-stone-500">
                          {item.description}
                        </p>
                      </div>

                      <input
                        type="checkbox"
                        name={item.name}
                        checked={Boolean(settings[item.name])}
                        onChange={handlePreferenceChange}
                        className="h-5 w-5 shrink-0 cursor-pointer accent-brand"
                      />
                    </label>
                  ))}
                </div>

                <div className="mt-7 border-t border-stone-100 pt-5">
                  <button
                    type="submit"
                    className="bg-brand px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-brand-dark"
                  >
                    Save Preferences
                  </button>

                  {renderMessage(preferencesMessage)}
                </div>
              </form>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
