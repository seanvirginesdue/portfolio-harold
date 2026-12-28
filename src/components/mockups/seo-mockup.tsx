const issues = [
  { label: "Missing meta description", level: "High", color: "#c93400" },
  { label: "Redirect chain", level: "Medium", color: "#8f5a00" },
  { label: "Image without alt text", level: "Low", color: "#0a58e0" },
];

const LINE = "M0 118C36 112 52 84 88 88s54 30 90 18 48-52 86-50 56 28 90 8 52-46 96-50";

export function SeoMockup() {
  return (
    <div className="relative mx-auto w-[36em] text-[length:clamp(10px,2.75cqw,20px)] text-ink">
      <div className="rounded-[1.6em] bg-white p-[1.7em] shadow-float ring-1 ring-black/5">
        <div className="flex items-center justify-between">
          <span className="text-[1.35em] font-semibold tracking-tight">Search performance</span>
          <span className="rounded-full bg-canvas px-[0.9em] py-[0.35em] text-muted">Sample data</span>
        </div>
        <div className="mt-[0.8em] flex gap-[1.4em] text-muted">
          <span className="flex items-center gap-[0.5em]">
            <span className="size-[0.6em] rounded-full bg-accent" />
            Clicks
          </span>
          <span className="flex items-center gap-[0.5em]">
            <span className="size-[0.6em] rounded-full bg-[#a8c8f8]" />
            Impressions
          </span>
        </div>

        <svg viewBox="0 0 450 150" className="mt-[1em] w-full overflow-visible">
          <defs>
            <linearGradient id="seo-area" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#0a58e0" stopOpacity="0.2" />
              <stop offset="1" stopColor="#0a58e0" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 50, 100, 150].map((y) => (
            <path key={y} d={`M0 ${y}H450`} stroke="#000" strokeOpacity="0.07" />
          ))}
          <path d={`${LINE}V150H0Z`} fill="url(#seo-area)" />
          <path
            d="M0 92c40 6 60-32 100-28s60 26 100 12 60-44 100-38 80 14 150-26"
            fill="none"
            stroke="#a8c8f8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d={LINE} fill="none" stroke="#0a58e0" strokeWidth="3" strokeLinecap="round" />
          <circle cx="264" cy="56" r="6" fill="#0a58e0" stroke="#fff" strokeWidth="3" />
        </svg>
      </div>

      <div className="relative -mt-[1.2em] ml-[5em] w-[28em] rounded-[1.4em] bg-white px-[1.5em] py-[1.1em] shadow-float ring-1 ring-black/5">
        <span className="font-semibold">Fix next</span>
        {issues.map(({ label, level, color }) => (
          <div key={label} className="mt-[0.65em] flex items-center justify-between border-t border-line pt-[0.65em]">
            <span>{label}</span>
            <span className="font-medium" style={{ color }}>
              {level}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
