// Builds the text of the CSV file for the "Download Report" button.
export function buildReportCsv({ period, stats, monthly }) {
  const lines = [
    "WASTRA - Sales Report (sample data)",
    `Period,${period}`,
    "",
    "Metric,Value,Change vs previous period (%)",
    `Total Sales (NPR),${stats.sales},${stats.changes.sales}`,
    `Total Orders,${stats.orders},${stats.changes.orders}`,
    `Total Customers,${stats.customers},${stats.changes.customers}`,
    `Total Products,${stats.products},${stats.changes.products}`,
    "",
    "Month,Sales (NPR)",
    ...monthly.map((m) => `${m.month},${m.sales}`),
  ];
  return lines.join("\n");
}

export function downloadTextFile(filename, text) {
  const blob = new Blob([text], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
