import { useState } from "react";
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
    setFormData(emptyAddress);
    setEditingId(null);
    setIsFormOpen(true);
    setMessage("");
  };

  const handleEdit = (address) => {
    setFormData({
      fullName: address.fullName,
      phone: address.phone,
      city: address.city,
      area: address.area,
      streetAddress: address.streetAddress,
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
    setFormData(emptyAddress);

    showMessage(
      editingId !== null
        ? "Address updated successfully."
        : "Address added successfully.",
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
    showMessage("Default address updated successfully.");
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingId(null);
    setFormData(emptyAddress);
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-cream px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-medium text-brand">WASTRA / My Account</p>

          <h1 className="mt-2 font-heading text-3xl font-bold text-stone-800">
            My Addresses
          </h1>

          <p className="mt-2 text-sm text-stone-500">
            Manage your delivery addresses.
          </p>
        </div>

        <div className="flex flex-col gap-8 md:flex-row">
          <AccountSidebar />

          <main className="min-w-0 flex-1">
            <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-heading text-xl font-semibold text-stone-800">
                    Saved Addresses
                  </h2>

                  <p className="mt-1 text-sm text-stone-500">
                    Add and manage the addresses used for your deliveries.
                  </p>
                </div>

                {!isFormOpen && (
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="rounded-lg bg-brand px-5 py-3 text-sm font-medium text-white transition hover:bg-brand-dark"
                  >
                    + Add New Address
                  </button>
                )}
              </div>

              {message && !isFormOpen && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`mt-5 rounded-lg border p-3 text-sm ${
                    messageType === "error"
                      ? "border-red-200 bg-red-50 text-red-700"
                      : "border-green-200 bg-green-50 text-green-700"
                  }`}
                >
                  {message}
                </p>
              )}

              {isFormOpen && (
                <form
                  onSubmit={handleSave}
                  className="mt-6 rounded-xl border border-stone-200 bg-stone-50 p-5"
                >
                  <h3 className="font-heading text-lg font-semibold text-stone-800">
                    {editingId !== null ? "Edit Address" : "Add New Address"}
                  </h3>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    {[
                      {
                        label: "Full Name",
                        name: "fullName",
                        placeholder: "Enter recipient's name",
                      },
                      {
                        label: "Phone Number",
                        name: "phone",
                        placeholder: "Enter phone number",
                      },
                      {
                        label: "City",
                        name: "city",
                        placeholder: "e.g. Kathmandu",
                      },
                      {
                        label: "Area",
                        name: "area",
                        placeholder: "e.g. Baneshwor",
                      },
                    ].map((field) => (
                      <div key={field.name}>
                        <label
                          htmlFor={field.name}
                          className="mb-2 block text-sm font-medium text-stone-700"
                        >
                          {field.label}
                        </label>

                        <input
                          id={field.name}
                          name={field.name}
                          type="text"
                          value={formData[field.name]}
                          onChange={handleInputChange}
                          placeholder={field.placeholder}
                          required
                          className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand"
                        />
                      </div>
                    ))}

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="streetAddress"
                        className="mb-2 block text-sm font-medium text-stone-700"
                      >
                        Street Address
                      </label>

                      <textarea
                        id="streetAddress"
                        name="streetAddress"
                        value={formData.streetAddress}
                        onChange={handleInputChange}
                        placeholder="House number, street name, landmark..."
                        rows={3}
                        required
                        className="w-full resize-y rounded-lg border border-stone-300 bg-white px-4 py-3 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand"
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="submit"
                      className="rounded-lg bg-brand px-6 py-3 text-sm font-medium text-white transition hover:bg-brand-dark"
                    >
                      {editingId !== null ? "Save Address" : "Add Address"}
                    </button>

                    <button
                      type="button"
                      onClick={handleCancel}
                      className="rounded-lg border border-stone-300 px-6 py-3 text-sm font-medium text-stone-600 transition hover:bg-white"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="mt-6 space-y-4">
                {addresses.length === 0 && !isFormOpen && (
                  <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50 px-5 py-12 text-center">
                    <p className="text-3xl">📍</p>

                    <h3 className="mt-3 font-semibold text-stone-800">
                      No addresses saved yet
                    </h3>

                    <p className="mt-2 text-sm text-stone-500">
                      Add your first delivery address to get started.
                    </p>
                  </div>
                )}

                {addresses.map((address) => (
                  <AddressCard
                    key={address.id}
                    address={address}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onSetDefault={handleSetDefault}
                  />
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
