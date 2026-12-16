// A simple area chart drawn with SVG, so no chart library is needed.
export default function SalesChart({ data, maxValue = 100000 }) {
  const width = 640;
  const height = 170;
  const padLeft = 36;
  const padRight = 8;
  const padTop = 8;
  const padBottom = 24;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const x = (i) => padLeft + (i * innerW) / (data.length - 1);
  const y = (value) => padTop + innerH - (value / maxValue) * innerH;

  const linePoints = data.map((d, i) => `${x(i)},${y(d.sales)}`).join(" ");
  const areaPoints = `${padLeft},${padTop + innerH} ${linePoints} ${x(data.length - 1)},${padTop + innerH}`;
  const ticks = [0, 25000, 50000, 75000, 100000];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full"
      role="img"
      aria-label="Monthly sales chart"
    >
      <defs>
        <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4b2e2b" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#4b2e2b" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {ticks.map((tick) => (
        <g key={tick}>
          <line
            x1={padLeft}
            x2={width - padRight}
            y1={y(tick)}
            y2={y(tick)}
            stroke="#e5e5e5"
            strokeWidth="1"
          />
          <text x={padLeft - 6} y={y(tick) + 3} textAnchor="end" fontSize="10" fill="#7d7d7d">
            {tick === 0 ? "0" : `${tick / 1000}k`}
          </text>
        </g>
      ))}

      <polygon points={areaPoints} fill="url(#salesFill)" />
      <polyline points={linePoints} fill="none" stroke="#4b2e2b" strokeWidth="2" />

      {data.map((d, i) => (
        <text key={d.month} x={x(i)} y={height - 6} textAnchor="middle" fontSize="10" fill="#7d7d7d">
          {d.month}
        </text>
      ))}
    </svg>
  );
}
