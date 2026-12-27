import { useState } from "react";
import AccountSidebar from "../../components/account/AccountSidebar";
import ProfileCard from "../../components/account/ProfileCard";
import { getAccountData, saveAccountData } from "../../data/accountData";

export default function CustomerProfile() {
  const [customer, setCustomer] = useState(() => getAccountData());
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(() => getAccountData());

  const handleEdit = () => {
    setFormData(customer);
    setIsEditing(true);
  };

  const handleSave = (e) => {
    e.preventDefault();

    const updatedCustomer = saveAccountData({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
    });

    setCustomer(updatedCustomer);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-cream px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-medium text-brand">WASTRA / My Account</p>

          <h1 className="mt-2 font-heading text-3xl font-bold text-stone-800">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-stone-500">
            Manage your personal information and account details.
          </p>
        </div>

        <div className="flex flex-col gap-8 md:flex-row">
          <AccountSidebar />

          <main className="min-w-0 flex-1 space-y-6">
            <ProfileCard customer={customer} onEdit={handleEdit} />

            {isEditing && (
              <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
                <h2 className="mb-5 font-heading text-xl font-semibold text-stone-800">
                  Edit Personal Information
                </h2>

                <form onSubmit={handleSave} className="space-y-4">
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
                        value={formData[field.name] || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            [field.name]: e.target.value,
                          })
                        }
                        required={field.name !== "phone"}
                        className="w-full rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                      />
                    </div>
                  ))}

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="submit"
                      className="rounded-lg bg-brand px-6 py-3 text-sm font-medium text-white hover:bg-brand-dark"
                    >
                      Save Changes
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="rounded-lg border border-stone-300 px-6 py-3 text-sm font-medium text-stone-600 hover:bg-stone-50"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </section>
            )}

            <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="font-heading text-xl font-semibold text-stone-800">
                Account Overview
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg bg-cream p-4">
                  <p className="text-sm text-stone-500">Account Status</p>
                  <p className="mt-2 font-semibold text-green-700">Active</p>
                </div>

                <div className="rounded-lg bg-cream p-4">
                  <p className="text-sm text-stone-500">Member Since</p>
                  <p className="mt-2 font-semibold text-stone-800">
                    December 2026
                  </p>
                </div>

                <div className="rounded-lg bg-cream p-4">
                  <p className="text-sm text-stone-500">Account Type</p>
                  <p className="mt-2 font-semibold text-stone-800">Customer</p>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
