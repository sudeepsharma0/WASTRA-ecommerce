// Sample customers for the admin Customers pages (Phase 1 demo only).
// "id" matches the customer ID used in the sample orders.
export const sampleCustomers = [
  {
    id: "C1001", name: "Ram Shrestha", email: "ramshrestha@example.com", phone: "9812345678",
    gender: "Male", dateOfBirth: "Jan 15, 2004", joinedOn: "Mar 12, 2026", status: "Active",
    address: "Kathmandu, Nepal", notes: "",
    addresses: [
      { label: "Home", line: "Kamalbinayak, Ward 10, Bhaktapur, Bagmati 44800, Nepal", isDefault: true },
      { label: "Office", line: "Koteshwor, Ward 32, Kathmandu, Bagmati 44600, Nepal", isDefault: false },
    ],
  },
  {
    id: "C1003", name: "Ram KC", email: "ram@example.com", phone: "9812345608",
    gender: "Male", dateOfBirth: "", joinedOn: "Mar 12, 2026", status: "Active",
    address: "Kirtipur, Kathmandu", notes: "",
    addresses: [{ label: "Home", line: "Kirtipur, Kathmandu", isDefault: true }],
  },
  {
    id: "C1007", name: "Priya Karki", email: "priya@example.com", phone: "9867788905",
    gender: "Female", dateOfBirth: "", joinedOn: "May 14, 2026", status: "Active",
    address: "Butwal, Rupandehi", notes: "",
    addresses: [{ label: "Home", line: "Butwal, Rupandehi", isDefault: true }],
  },
  {
    id: "C1011", name: "Shiven Thapa", email: "shiven@example.com", phone: "9803456703",
    gender: "Male", dateOfBirth: "", joinedOn: "Jul 21, 2026", status: "Active",
    address: "Pokhara, Kaski", notes: "",
    addresses: [{ label: "Home", line: "Pokhara, Kaski", isDefault: true }],
  },
  {
    id: "C1014", name: "Arjun Singh", email: "arjun@example.com", phone: "9845566706",
    gender: "Male", dateOfBirth: "", joinedOn: "Apr 28, 2026", status: "Inactive",
    address: "Bharatpur, Chitwan", notes: "Has not logged in for a long time.",
    addresses: [{ label: "Home", line: "Bharatpur, Chitwan", isDefault: true }],
  },
  {
    id: "C1018", name: "Sita Gurung", email: "sita@example.com", phone: "9841234502",
    gender: "Female", dateOfBirth: "", joinedOn: "Jun 05, 2026", status: "Active",
    address: "New Road, Kathmandu", notes: "",
    addresses: [{ label: "Home", line: "New Road, Kathmandu", isDefault: true }],
  },
  {
    id: "C1020", name: "Sneha KC", email: "sneha@example.com", phone: "9818877607",
    gender: "Female", dateOfBirth: "", joinedOn: "Sep 09, 2026", status: "Suspended",
    address: "Patan, Lalitpur", notes: "Two cancelled orders in a row.",
    addresses: [{ label: "Home", line: "Patan, Lalitpur", isDefault: true }],
  },
  {
    id: "C1023", name: "Zayn Malik", email: "zayn@example.com", phone: "9812345601",
    gender: "Male", dateOfBirth: "", joinedOn: "Aug 12, 2026", status: "Active",
    address: "Lalitpur, Nepal", notes: "",
    addresses: [{ label: "Home", line: "Lalitpur, Nepal", isDefault: true }],
  },
  {
    id: "C1025", name: "Daisy Karki", email: "daisy@example.com", phone: "9851122304",
    gender: "Female", dateOfBirth: "", joinedOn: "Dec 02, 2026", status: "Pending",
    address: "Baneshwor, Kathmandu", notes: "",
    addresses: [{ label: "Home", line: "Baneshwor, Kathmandu", isDefault: true }],
  },
  {
    id: "C1026", name: "Anita Rai", email: "anitarai@example.com", phone: "9851234567",
    gender: "Female", dateOfBirth: "", joinedOn: "Dec 14, 2026", status: "Blocked",
    address: "Baneshwor, Kathmandu", notes: "Blocked after a payment dispute.",
    addresses: [{ label: "Home", line: "Baneshwor, Kathmandu", isDefault: true }],
  },
];
