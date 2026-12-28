import { Bell, FileText, House, Megaphone, Search, Settings, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const sidebar = [
  { label: "Overview", icon: House },
  { label: "Residents", icon: Users },
  { label: "Requests", icon: FileText },
  { label: "Announcements", icon: Megaphone },
  { label: "Settings", icon: Settings },
];

const requests = [
  { document: "Barangay clearance", resident: "Resident A", status: "In review", tone: "bg-amber-100 text-amber-900" },
  { document: "Certificate of residency", resident: "Resident B", status: "Approved", tone: "bg-blue-100 text-blue-900" },
  { document: "Certificate of indigency", resident: "Resident C", status: "Ready", tone: "bg-emerald-100 text-emerald-900" },
  { document: "Business clearance", resident: "Resident D", status: "Submitted", tone: "bg-zinc-100 text-zinc-700" },
];

const stages = ["Submitted", "In review", "Ready"];

export function BarangayMockup() {
  return (
    <div className="relative w-[52em] text-[length:clamp(10px,1.92cqw,20px)] text-ink">
      <div className="flex overflow-hidden rounded-[1.4em] bg-white shadow-float ring-1 ring-black/5">
        <div className="w-[12.5em] shrink-0 bg-[#f3f5f9] p-[1.1em]">
          <div className="mb-[1.6em] flex gap-[0.45em]">
            {["#ff6159", "#ffbd2e", "#28c941"].map((color) => (
              <span key={color} className="size-[0.75em] rounded-full" style={{ background: color }} />
            ))}
          </div>
          {sidebar.map(({ label, icon: Icon }, index) => (
            <div
              key={label}
              className={cn(
                "mb-[0.25em] flex items-center gap-[0.7em] rounded-[0.7em] px-[0.8em] py-[0.65em]",
                index === 0 ? "bg-accent text-white" : "text-muted",
              )}
            >
              <Icon className="size-[1.15em]" />
              {label}
            </div>
          ))}
        </div>

        <div className="grow p-[1.7em]">
          <div className="flex items-center justify-between">
            <span className="text-[1.6em] font-semibold tracking-tight">Overview</span>
            <span className="flex items-center gap-[0.8em] text-muted">
              <span className="flex w-[13em] items-center gap-[0.6em] rounded-full bg-canvas px-[1em] py-[0.6em]">
                <Search className="size-[1em]" />
                Find a resident
              </span>
              <Bell className="size-[1.3em]" />
            </span>
          </div>

          <div className="mt-[1.5em] grid grid-cols-3 gap-[0.9em]">
            {stages.map((stage, index) => (
              <div key={stage} className="rounded-[1em] bg-canvas p-[1.1em]">
                <span className="text-muted">{stage}</span>
                <span className="mt-[1.1em] flex gap-[0.3em]">
                  {[0, 1, 2].map((step) => (
                    <span
                      key={step}
                      className={cn("h-[0.4em] grow rounded-full", step <= index ? "bg-accent" : "bg-black/10")}
                    />
                  ))}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-[1.6em] mb-[0.5em] font-semibold">Document requests</div>
          {requests.map(({ document, resident, status, tone }) => (
            <div key={document} className="flex items-center border-t border-line py-[0.85em]">
              <span className="w-[15em] font-medium">{document}</span>
              <span className="grow text-muted">{resident}</span>
              <span className={cn("rounded-full px-[0.9em] py-[0.25em] font-medium", tone)}>{status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
