export default function StatusTabs({ options, value, onChange, counts }) {
  return (
    <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = option === value;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              active
                ? "border-brand bg-brand text-white"
                : "border-[#b2b2b2] bg-white text-black hover:bg-[#f3eeea]"
            }`}
          >
            {option}
            <span className="ml-1 opacity-70">({counts[option]})</span>
          </button>
        );
      })}
    </div>
  );
}
