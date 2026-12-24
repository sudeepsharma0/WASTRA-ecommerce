import { orderTotal } from "./orders";

export const CUSTOMER_STATUSES = ["Active", "Inactive", "Pending", "Blocked", "Suspended"];

export const JOINED_OPTIONS = ["Anytime", "Last 7 days", "Last 30 days", "This year"];

// The sample data was written for this date, so the date filters use it
// instead of the real clock. Replace with new Date() when real data exists.
const SAMPLE_TODAY = new Date("Dec 22, 2026");
const DAY = 24 * 60 * 60 * 1000;

export function matchesJoined(joinedOn, option) {
  if (option === "Anytime") return true;
  const joined = new Date(joinedOn);
  if (option === "This year") return joined.getFullYear() === SAMPLE_TODAY.getFullYear();
  const days = option === "Last 7 days" ? 7 : 30;
  const age = SAMPLE_TODAY - joined;
  return age >= 0 && age <= days * DAY;
}

// Orders, total spent (cancelled orders are not counted) and last order date.
export function customerStats(customer, orders) {
  const own = orders.filter((o) => o.customer.customerId === customer.id);
  const spent = own
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + orderTotal(o), 0);
  const lastOrder = own.length > 0 ? own[0].placedOn.split(" ").slice(0, 3).join(" ") : "—";
  return { orders: own, totalOrders: own.length, totalSpent: spent, lastOrder };
}
