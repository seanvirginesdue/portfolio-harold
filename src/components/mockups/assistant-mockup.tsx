import { Check, Code, ListTree, ScanSearch, Sparkles } from "lucide-react";

const agents = [
  { name: "Planner", task: "Breaks down the work", icon: ListTree },
  { name: "Coder", task: "Writes the change", icon: Code },
  { name: "Reviewer", task: "Checks the result", icon: ScanSearch },
];

const diff = [
  { sign: " ", code: "def load_config(path):" },
  { sign: "-", code: "    return json.load(open(path))" },
  { sign: "+", code: "    with open(path) as file:" },
  { sign: "+", code: "        return json.load(file)" },
];

const diffTone: Record<string, string> = {
  "+": "bg-emerald-400/10 text-emerald-300",
  "-": "bg-rose-400/10 text-rose-300",
  " ": "text-night-muted",
};

export function AssistantMockup() {
  return (
    <div className="grid items-center gap-y-5 text-[length:clamp(13px,1.3cqw,16px)] text-white @3xl:grid-cols-[1fr_5em_1fr_5em_1.3fr] @3xl:gap-y-0">
      <div className="rounded-[1.5em] bg-night-raised p-[1.4em] shadow-float ring-1 ring-night-line">
        <div className="flex items-center gap-[0.6em] text-night-muted">
          <Sparkles className="size-[1.2em] text-accent-bright" />
          New task
        </div>
        <p className="mt-[0.9em] text-[1.2em] leading-snug font-medium tracking-tight">
          Close the config file safely after reading it.
          <span className="ml-[0.15em] inline-block h-[1em] w-[2px] translate-y-[0.15em] animate-caret bg-accent-bright" />
        </p>
      </div>

      <svg viewBox="0 0 80 240" fill="none" stroke="#6aabff" strokeWidth="1.5" className="hidden w-full @3xl:block">
        {["M0 120C44 120 36 34 80 34", "M0 120H80", "M0 120C44 120 36 206 80 206"].map((path) => (
          <path key={path} d={path} className="animate-flow" />
        ))}
      </svg>

      <div className="grid gap-[0.9em]">
        {agents.map(({ name, task, icon: Icon }) => (
          <div key={name} className="flex items-center gap-[0.9em] rounded-[1.3em] bg-night-raised p-[1em] ring-1 ring-night-line">
            <span className="grid size-[2.6em] shrink-0 place-items-center rounded-[0.8em] bg-accent-bright/15 text-accent-bright">
              <Icon className="size-[1.25em]" />
            </span>
            <span>
              <span className="block font-medium">{name}</span>
              <span className="block text-[0.9em] text-night-muted">{task}</span>
            </span>
          </div>
        ))}
      </div>

      <svg viewBox="0 0 80 240" fill="none" stroke="#6aabff" strokeWidth="1.5" className="hidden w-full @3xl:block">
        {["M0 34C44 34 36 120 80 120", "M0 120H80", "M0 206C44 206 36 120 80 120"].map((path) => (
          <path key={path} d={path} className="animate-flow" />
        ))}
      </svg>

      <div className="min-w-0 overflow-hidden rounded-[1.5em] bg-night-raised shadow-float ring-1 ring-night-line">
        <div className="px-[1.4em] pt-[1.2em] pb-[0.8em] font-medium">Proposed change</div>
        <div className="font-mono text-[0.85em] leading-[1.9]">
          {diff.map(({ sign, code }) => (
            <div key={code} className={`overflow-hidden px-[1.6em] whitespace-pre ${diffTone[sign]}`}>
              {sign} {code}
            </div>
          ))}
        </div>
        <div className="flex gap-[0.6em] p-[1.3em] font-medium">
          <span className="flex items-center gap-[0.4em] rounded-full bg-white px-[1.1em] py-[0.5em] text-ink">
            <Check className="size-[1.1em]" />
            Approve
          </span>
          <span className="rounded-full bg-white/10 px-[1.1em] py-[0.5em]">Revise</span>
        </div>
      </div>
    </div>
  );
}
