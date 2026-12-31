import { useState } from "react";
import { MapPin, Plus, X, CheckCircle2 } from "lucide-react";
import AccountSidebar from "../../components/account/AccountSidebar";
import AddressCard from "../../components/account/AddressCard";
import { getAddresses, saveAddresses } from "../../data/accountData";

const emptyAddress = {
  fullName: "",
  phone: "",
  city: "",
  area: "",
  streetAddress: "",
};

const addressFields = [
  {
    label: "Recipient's Full Name",
    name: "fullName",
    placeholder: "Enter recipient's full name",
    type: "text",
  },
  {
    label: "Phone Number",
    name: "phone",
    placeholder: "e.g. 98XXXXXXXX",
    type: "tel",
  },
  {
    label: "City",
    name: "city",
    placeholder: "e.g. Kathmandu",
    type: "text",
  },
  {
    label: "Area / Locality",
    name: "area",
    placeholder: "e.g. New Baneshwor",
    type: "text",
  },
];

export default function AddressManagement() {
  const [addresses, setAddresses] = useState(() => getAddresses());
  const [formData, setFormData] = useState(emptyAddress);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  const updateAddresses = (updatedAddresses) => {
    setAddresses(updatedAddresses);
    saveAddresses(updatedAddresses);
  };

  const handleAdd = () => {
    setFormData({ ...emptyAddress });
    setEditingId(null);
    setIsFormOpen(true);
    setMessage("");
  };

  const handleEdit = (address) => {
    setFormData({
      fullName: address.fullName || "",
      phone: address.phone || "",
      city: address.city || "",
      area: address.area || "",
      streetAddress: address.streetAddress || "",
    });

    setEditingId(address.id);
    setIsFormOpen(true);
    setMessage("");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    const cleanedAddress = {
      fullName: formData.fullName.trim(),
      phone: formData.phone.trim(),
      city: formData.city.trim(),
      area: formData.area.trim(),
      streetAddress: formData.streetAddress.trim(),
    };

    if (Object.values(cleanedAddress).some((value) => !value)) {
      showMessage("Please complete all address fields.", "error");
      return;
    }

    let updatedAddresses;

    if (editingId !== null) {
      updatedAddresses = addresses.map((address) =>
        address.id === editingId ? { ...address, ...cleanedAddress } : address,
      );
    } else {
      const newAddress = {
        id: Date.now(),
        ...cleanedAddress,
        isDefault: addresses.length === 0,
      };

      updatedAddresses = [...addresses, newAddress];
    }

    updateAddresses(updatedAddresses);

    setIsFormOpen(false);
    setEditingId(null);
    setFormData({ ...emptyAddress });

    showMessage(
      editingId !== null
        ? "Address updated successfully."
        : "New address saved successfully.",
    );
  };

  const handleDelete = (id) => {
    const addressToDelete = addresses.find((address) => address.id === id);

    let updatedAddresses = addresses.filter((address) => address.id !== id);

    if (addressToDelete?.isDefault && updatedAddresses.length > 0) {
      updatedAddresses = updatedAddresses.map((address, index) => ({
        ...address,
        isDefault: index === 0,
      }));
    }

    updateAddresses(updatedAddresses);
    showMessage("Address deleted successfully.");
  };

  const handleSetDefault = (id) => {
    const updatedAddresses = addresses.map((address) => ({
      ...address,
      isDefault: address.id === id,
    }));

    updateAddresses(updatedAddresses);
    showMessage("Default delivery address updated.");
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingId(null);
    setFormData({ ...emptyAddress });
    setMessage("");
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
            <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-heading text-2xl font-medium text-brand-dark">
                  My Addresses
                </h2>

                <p className="mt-2 text-sm text-text">
                  Manage the addresses used for your deliveries.
                </p>

                <p className="mt-3 text-xs uppercase tracking-wider text-stone-500">
                  {addresses.length}{" "}
                  {addresses.length === 1 ? "Saved Address" : "Saved Addresses"}
                </p>
              </div>

              {!isFormOpen && (
                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex w-fit items-center gap-2 bg-brand px-5 py-3 text-sm text-white transition hover:bg-brand-dark"
                >
                  <Plus size={17} />
                  Add New Address
                </button>
              )}
            </div>

            {message && !isFormOpen && (
              <div
                role="status"
                aria-live="polite"
                className={`mb-6 flex items-center gap-2 border px-4 py-3 text-sm ${
                  messageType === "error"
                    ? "border-red-200 bg-red-50 text-red-700"
                    : "border-green-200 bg-green-50 text-green-700"
                }`}
              >
                <CheckCircle2 size={17} />
                {message}
              </div>
            )}

            {isFormOpen && (
              <section className="mb-8 bg-white px-5 py-7 sm:px-8 sm:py-9">
                <div className="mb-7 flex items-start justify-between gap-4 border-b border-sand pb-5">
                  <div>
                    <p className="mb-2 text-xs uppercase tracking-[0.18em] text-terracotta">
                      Delivery details
                    </p>

                    <h3 className="font-heading text-2xl text-brand-dark">
                      {editingId !== null ? "Edit Address" : "Add New Address"}
                    </h3>

                    <p className="mt-2 text-sm text-text">
                      Enter the details for your delivery destination.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCancel}
                    aria-label="Close address form"
                    className="p-2 text-stone-500 transition hover:text-brand-dark"
                  >
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleSave} className="max-w-3xl">
                  <div className="grid gap-x-7 sm:grid-cols-2">
                    {addressFields.map((field) => (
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
                          value={formData[field.name]}
                          onChange={handleInputChange}
                          placeholder={field.placeholder}
                          required
                          className="w-full border border-sand bg-white px-4 py-3 text-sm text-brand-dark outline-none transition placeholder:text-stone-400 focus:border-brand"
                        />
                      </div>
                    ))}

                    <div className="mb-6 sm:col-span-2">
                      <label
                        htmlFor="streetAddress"
                        className="mb-2 block text-sm font-medium text-brand-dark"
                      >
                        Street Address / House Details
                      </label>

                      <textarea
                        id="streetAddress"
                        name="streetAddress"
                        value={formData.streetAddress}
                        onChange={handleInputChange}
                        placeholder="House number, street name, landmark or nearby location..."
                        rows={4}
                        required
                        className="w-full resize-y border border-sand bg-white px-4 py-3 text-sm text-brand-dark outline-none transition placeholder:text-stone-400 focus:border-brand"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 border-t border-sand pt-6">
                    <button
                      type="submit"
                      className="bg-brand px-6 py-3 text-sm text-white transition hover:bg-brand-dark"
                    >
                      {editingId !== null ? "Save Changes" : "Save Address"}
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
            )}

            {!isFormOpen && addresses.length === 0 && (
              <section className="bg-white px-6 py-16 text-center sm:py-20">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-cream">
                  <MapPin size={25} strokeWidth={1.4} className="text-brand" />
                </div>

                <h3 className="mt-6 font-heading text-2xl text-brand-dark">
                  No saved addresses
                </h3>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-text">
                  Your delivery addresses will appear here once you add one.
                  Save an address to make your next order easier.
                </p>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="mt-7 bg-brand px-6 py-3 text-sm text-white transition hover:bg-brand-dark"
                >
                  Add Your First Address
                </button>
              </section>
            )}

            {!isFormOpen && addresses.length > 0 && (
              <section className="space-y-4">
                {addresses
                  .filter((address) => address.isDefault)
                  .map((address) => (
                    <AddressCard
                      key={address.id}
                      address={address}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                      onSetDefault={handleSetDefault}
                    />
                  ))}

                {addresses
                  .filter((address) => !address.isDefault)
                  .map((address) => (
                    <AddressCard
                      key={address.id}
                      address={address}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                      onSetDefault={handleSetDefault}
                    />
                  ))}
              </section>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
