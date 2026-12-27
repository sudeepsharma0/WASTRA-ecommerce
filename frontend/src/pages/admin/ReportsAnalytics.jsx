import { useState } from "react";
import SalesChart from "../../components/admin/SalesChart";
import {
  BagIcon,
  CashIcon,
  PackageIcon,
  UsersIcon,
} from "../../components/admin/icons";
import { salesByMonth } from "../../data/adminDashboardData";
import { reportPeriods, reportStats } from "../../data/reportsData";
import { buildReportCsv, downloadTextFile } from "../../utils/reports";
import { formatNpr, formatNumber } from "../../utils/formatters";

const cardClass = "rounded-[10px] border border-[#b2b2b2] bg-white p-5";

function Change({ value }) {
  const up = value >= 0;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
        up ? "bg-[#b2eebe] text-[#0e630b]" : "bg-[#ffd3d3] text-[#a50808]"
      }`}
    >
      <span aria-hidden="true">{up ? "▲" : "▼"}</span>
      {Math.abs(value)}%
      <span className="sr-only">
        {up ? " increase" : " decrease"} compared with the previous period
      </span>
    </span>
  );
}

function ReportCard({ label, value, change, icon: IconComponent }) {
  return (
    <div className={cardClass}>
      <div className="flex items-center justify-between">
        <span className="flex size-[45px] items-center justify-center rounded-[11px] bg-[#a0633c] text-white">
          <IconComponent size={24} />
        </span>
        <Change value={change} />
      </div>
      <p className="mt-3 text-sm font-medium">{label}</p>
      <p className="mt-1 text-[28px] font-bold leading-tight">{value}</p>
    </div>
  );
}

export default function ReportsAnalytics() {
  const [period, setPeriod] = useState("This Month");
  const [notice, setNotice] = useState("");
  const stats = reportStats[period];

  const handleDownload = () => {
    const csv = buildReportCsv({ period, stats, monthly: salesByMonth });
    const name = `wastra-report-${period.toLowerCase().replace(/\s+/g, "-")}.csv`;
    downloadTextFile(name, csv);
    setNotice(`${name} was downloaded. It contains sample data only (demo).`);
  };

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold">Analytics</h1>
          <p className="mt-1 text-sm text-[#454545]">
            Track your store performance and sales insights
          </p>
          <p className="mt-1 text-xs text-[#6b7280]">
            Demo only: all numbers on this page are sample data.
          </p>
        </div>
        <button
          type="button"
          onClick={handleDownload}
          className="rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-dark"
        >
          Download Report
        </button>
      </div>

      {notice && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-[#0e630b] bg-[#e6f8ea] px-4 py-3 text-sm text-[#0e630b]"
        >
          {notice}
        </p>
      )}

      <div role="group" aria-label="Report period" className="mt-6 inline-flex rounded-full border border-[#b2b2b2] bg-white p-1">
        {reportPeriods.map((option) => {
          const active = option === period;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => setPeriod(option)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                active ? "bg-brand text-white" : "text-black hover:bg-[#f3eeea]"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      <section
        aria-label={`Summary for ${period}`}
        className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <ReportCard label="Total Sales" value={formatNpr(stats.sales)} change={stats.changes.sales} icon={CashIcon} />
        <ReportCard label="Total Orders" value={formatNumber(stats.orders)} change={stats.changes.orders} icon={BagIcon} />
        <ReportCard label="Total Customers" value={formatNumber(stats.customers)} change={stats.changes.customers} icon={UsersIcon} />
        <ReportCard label="Total Products" value={formatNumber(stats.products)} change={stats.changes.products} icon={PackageIcon} />
      </section>

      <section className={`${cardClass} mt-4 rounded-2xl`}>
        <div className="flex items-center justify-between pb-4">
          <h2 className="text-base font-medium">Sales Overview</h2>
          <span className="text-sm text-[#454545]">Yearly</span>
        </div>
        <SalesChart data={salesByMonth} />
      </section>
    </div>
  );
}
