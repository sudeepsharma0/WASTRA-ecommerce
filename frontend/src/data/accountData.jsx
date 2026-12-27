const STORAGE_KEY = "wastra_account_data";
const ADDRESS_STORAGE_KEY = "wastra_saved_addresses";

export const defaultAccountData = {
  name: "Sudeep Sharma",
  email: "sudeep@example.com",
  phone: "+977 9875643210",
  emailNotifications: true,
  orderUpdates: true,
  promotionalOffers: false,
};

export function getAccountData() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    return savedData
      ? { ...defaultAccountData, ...JSON.parse(savedData) }
      : defaultAccountData;
  } catch {
    return defaultAccountData;
  }
}

export function saveAccountData(updatedData) {
  const currentData = getAccountData();

  const newData = {
    ...currentData,
    ...updatedData,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));

  return newData;
}

// Address management

export function getAddresses() {
  try {
    const savedAddresses = localStorage.getItem(ADDRESS_STORAGE_KEY);
    return savedAddresses ? JSON.parse(savedAddresses) : [];
  } catch {
    return [];
  }
}

export function saveAddresses(addresses) {
  localStorage.setItem(ADDRESS_STORAGE_KEY, JSON.stringify(addresses));
  return addresses;
}
