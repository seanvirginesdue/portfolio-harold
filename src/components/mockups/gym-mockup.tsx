import { Check } from "lucide-react";

const SIZE = 21;

/** A decorative QR-style pattern. It is not a scannable code. */
function isFilled(x: number, y: number): boolean {
  for (const [left, top] of [[0, 0], [SIZE - 7, 0], [0, SIZE - 7]]) {
    const dx = x - left;
    const dy = y - top;
    if (dx >= -1 && dx <= 7 && dy >= -1 && dy <= 7) {
      const ring = Math.max(Math.abs(dx - 3), Math.abs(dy - 3));
      return ring === 3 || ring <= 1;
    }
  }
  return (x * 7 + y * 13 + x * y * 5 + ((x ^ y) % 5)) % 7 < 3;
}

const qrPath = Array.from({ length: SIZE * SIZE }, (_, index) => [index % SIZE, Math.floor(index / SIZE)])
  .filter(([x, y]) => isFilled(x, y))
  .map(([x, y]) => `M${x} ${y}h1v1h-1z`)
  .join("");

export function GymMockup() {
  return (
    <div className="mx-auto w-[20em] text-[length:clamp(13px,2.9cqw,18px)] text-white">
      <div className="rounded-[3.2em] bg-[#2b2e38] p-[0.55em] shadow-float ring-1 ring-white/15">
        <div className="overflow-hidden rounded-[2.7em] bg-black px-[1.4em] pt-[0.9em] pb-[2em]">
          <div className="mx-auto h-[1.5em] w-[5.4em] rounded-full bg-[#1b1d24]" />
          <div className="mt-[1.6em] flex items-end justify-between">
            <span className="text-[1.45em] leading-tight font-semibold tracking-tight">
              Member
              <br />
              pass
            </span>
            <span className="flex items-center gap-[0.35em] rounded-full bg-[#c5f36b] px-[0.8em] py-[0.3em] text-[0.8em] font-semibold text-black">
              <Check className="size-[1.1em]" strokeWidth={3} />
              Active
            </span>
          </div>

          <div className="relative mx-auto mt-[1.4em] w-[14.4em] rounded-[1.7em] bg-white p-[1.2em]">
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} shapeRendering="crispEdges" className="size-[12em]">
              <path d={qrPath} fill="#0a0b0f" />
            </svg>
            <span className="absolute inset-x-[0.7em] top-[1.35em] h-[0.18em] animate-scan rounded-full bg-[#6fbf00] shadow-[0_0_1em_0.25em_rgb(150_220_40/0.55)]" />
          </div>

          <div className="mt-[1.4em] rounded-[1.4em] bg-[#1b1d24] p-[1.1em]">
            <div className="flex justify-between text-[0.85em] text-night-muted">
              <span>Plan</span>
              <span>Status</span>
            </div>
            <div className="mt-[0.2em] flex justify-between font-medium">
              <span>Monthly</span>
              <span>Ready to scan</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
