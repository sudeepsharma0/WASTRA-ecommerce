export default function StatCard({ label, value, icon: IconComponent }) {
  return (
    <div className="flex flex-col items-center rounded-[10px] border border-[#b2b2b2] bg-white px-4 py-5 text-center">
      <span className="flex size-[45px] items-center justify-center rounded-[11px] bg-[#a0633c] text-white">
        <IconComponent size={24} />
      </span>
      <p className="mt-3 text-sm font-medium">{label}</p>
      <p className="mt-1 text-[28px] font-bold leading-tight xl:text-[32px]">
        {value}
      </p>
    </div>
  );
}
