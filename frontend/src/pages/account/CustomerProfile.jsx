import { useState } from "react";
import AccountSidebar from "../../components/account/AccountSidebar";
import ProfileCard from "../../components/account/ProfileCard";
import { getAccountData, saveAccountData } from "../../data/accountData";

const fields = [
  { label: "Full Name", name: "name", type: "text" },
  { label: "Email Address", name: "email", type: "email" },
  { label: "Phone Number", name: "phone", type: "tel" },
];

function DetailItem({ label, value }) {
  return (
    <div className="border-b border-sand py-5 last:border-b-0">
      <p className="mb-2 text-xs uppercase tracking-wider text-stone-500">
        {label}
      </p>
      <p className="wrap-break-word text-sm text-brand-dark">
        {value || "Not added"}
      </p>
    </div>
  );
}

export default function CustomerProfile() {
  const [customer, setCustomer] = useState(() => getAccountData());
  const [formData, setFormData] = useState(() => getAccountData());
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  const handleEdit = () => {
    setFormData(customer);
    setMessage("");
    setIsEditing(true);
  };

  const handleCancel = () => {
    setFormData(customer);
    setMessage("");
    setIsEditing(false);
  };

  const handleSave = (e) => {
    e.preventDefault();

    const updatedCustomer = saveAccountData({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
    });

    setCustomer(updatedCustomer);
    setFormData(updatedCustomer);
    setIsEditing(false);
    setMessage("Your profile has been updated.");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-cream px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10">
          <h1 className="font-heading text-3xl font-medium text-brand-dark sm:text-4xl">
            My Account
          </h1>
        </header>

        <div className="grid gap-10 md:grid-cols-[240px_minmax(0,1fr)] lg:gap-14">
          <AccountSidebar />

          <main className="min-w-0">
            <div className="mb-8">
              <h2 className="font-heading text-2xl font-medium text-brand-dark">
                My Profile
              </h2>
              <p className="mt-2 text-sm text-text">
                Your personal information and contact details.
              </p>
            </div>

            <div className="bg-white px-5 py-7 sm:px-8 sm:py-9">
              <ProfileCard customer={customer} onEdit={handleEdit} />

              {message && !isEditing && (
                <p role="status" className="mt-5 text-sm text-green-700">
                  {message}
                </p>
              )}

              {isEditing ? (
                <section className="pt-8">
                  <div className="mb-7">
                    <h3 className="font-heading text-xl text-brand-dark">
                      Edit Personal Information
                    </h3>
                    <p className="mt-2 text-sm text-text">
                      Update the contact information associated with your
                      account.
                    </p>
                  </div>

                  <form onSubmit={handleSave} className="max-w-2xl">
                    <div className="grid gap-x-8 sm:grid-cols-2">
                      {fields.map((field) => (
                        <div key={field.name} className="mb-6">
                          <label
                            htmlFor={field.name}
                            className="mb-2 block text-sm font-medium text-brand-dark"
                          >
                            {field.label}
                          </label>

                          <input
                            id={field.name}
                            name={field.name}
                            type={field.type}
                            value={formData[field.name] || ""}
                            onChange={handleInputChange}
                            required={field.name !== "phone"}
                            className="w-full border border-sand bg-white px-4 py-3 text-sm text-brand-dark outline-none transition focus:border-brand"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <button
                        type="submit"
                        className="bg-brand px-6 py-3 text-sm text-white transition hover:bg-brand-dark"
                      >
                        Save Changes
                      </button>

                      <button
                        type="button"
                        onClick={handleCancel}
                        className="border border-sand px-6 py-3 text-sm text-brand-dark transition hover:bg-cream"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </section>
              ) : (
                <section className="pt-8">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="font-heading text-xl text-brand-dark">
                      Personal Details
                    </h3>
                  </div>

                  <div className="grid gap-x-10 sm:grid-cols-2">
                    <DetailItem label="Full Name" value={customer.name} />
                    <DetailItem label="Email Address" value={customer.email} />
                    <DetailItem label="Phone Number" value={customer.phone} />
                  </div>

                  <div className="mt-8 border-t border-sand pt-6">
                    <p className="text-sm leading-6 text-text">
                      Keep your contact information up to date so we can
                      communicate with you about your account and orders.
                    </p>
                  </div>
                </section>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
