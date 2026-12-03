import { profile, projectCount } from "@/content/profile";

const lines = [
  { label: "loading runtime", value: "typescript · node.js" },
  { label: "mounting frontend", value: "angular · react · next.js" },
  { label: "wiring backend", value: "nestjs · express · prisma" },
  { label: "connecting data", value: "postgresql · mongodb" },
  { label: "provisioning cloud", value: "aws s3 · cloudfront · ec2" },
  { label: "integrating", value: "stripe · openai · oauth" },
] as const;

const STEP_MS = 320;

/** A faux boot sequence that reads like the portfolio is compiling itself (CSS-only animation). */
export function BootLog() {
  return (
    <div className="overflow-hidden rounded-xl border border-line-2 bg-ink-2/90 shadow-[0_40px_120px_-40px_rgb(200_255_61/0.18)]">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-rose/80" aria-hidden />
        <span className="size-2.5 rounded-full bg-[#ffcc4d]/80" aria-hidden />
        <span className="size-2.5 rounded-full bg-signal/80" aria-hidden />
        <span className="ml-3 font-mono text-[11px] text-fg-3">zsh — bharat@noida: ~/portfolio</span>
      </div>

      <div
        className="space-y-2 p-5 font-mono text-[12.5px] leading-relaxed md:text-[13px]"
        role="group"
        aria-label="Skills boot sequence"
      >
        <p>
          <span className="text-signal">➜</span> <span className="text-cyan">~</span>{" "}
          <span className="text-fg">bharat --init --env=production</span>
        </p>
        {lines.map((line, i) => (
          <p
            key={line.label}
            className="flex animate-[boot_0.35s_ease-out_both] gap-3"
            style={{ animationDelay: `${500 + i * STEP_MS}ms` }}
          >
            <span className="text-signal" aria-hidden>
              ✓
            </span>
            <span className="w-36 shrink-0 text-fg-3 max-sm:w-28">{line.label}</span>
            <span className="truncate text-fg-2">{line.value}</span>
          </p>
        ))}
        <p
          className="animate-[boot_0.4s_ease-out_both] pt-2 text-fg"
          style={{ animationDelay: `${600 + lines.length * STEP_MS}ms` }}
        >
          <span className="text-cyan">→</span> ready · <span className="text-signal">{projectCount} platforms</span>{" "}
          shipped across <span className="text-signal">{profile.yearsOfExperience} years</span>
          <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-signal" aria-hidden />
        </p>
      </div>
    </div>
  );
}
