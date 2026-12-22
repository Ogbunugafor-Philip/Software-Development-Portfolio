export function TrendChart() {
  return (
    <div className="relative h-56 overflow-hidden rounded-xl bg-muted/40 p-4">
      <div className="absolute inset-x-4 bottom-10 top-4 flex flex-col justify-between">
        {[1, 2, 3, 4].map((line) => (
          <span key={line} className="border-t border-dashed border-border" />
        ))}
      </div>
      <svg
        viewBox="0 0 600 180"
        preserveAspectRatio="none"
        className="relative h-[calc(100%-24px)] w-full"
        role="img"
        aria-label="Growth trend chart preview"
      >
        <defs>
          <linearGradient id="trend-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d97706" stopOpacity=".35" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 155 C60 145 75 110 130 122 S210 94 260 104 S330 57 380 75 S470 28 520 48 S575 16 600 20 L600 180 L0 180 Z"
          fill="url(#trend-fill)"
        />
        <path
          d="M0 155 C60 145 75 110 130 122 S210 94 260 104 S330 57 380 75 S470 28 520 48 S575 16 600 20"
          fill="none"
          stroke="#d97706"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
      <div className="flex justify-between text-[10px] font-medium text-muted-foreground">
        <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span>
        <span>Sep</span><span>Nov</span>
      </div>
    </div>
  );
}
