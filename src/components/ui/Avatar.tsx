import Image from "next/image";
import { profile } from "@/content/profile";

/**
 * Headshot with a signal-gradient ring. Falls back to a serif monogram until a
 * photo is added via `profile.photo`.
 */
export function Avatar({ size = 96 }: { size?: number }) {
  return (
    <div
      className="relative shrink-0 rounded-full bg-[conic-gradient(from_200deg,var(--color-signal),var(--color-cyan),var(--color-violet),var(--color-signal))] p-[2px]"
      style={{ width: size, height: size }}
    >
      <div className="grid size-full place-items-center overflow-hidden rounded-full bg-ink">
        {profile.photo ? (
          <Image
            src={profile.photo}
            alt={`Photo of ${profile.name}`}
            width={size * 2}
            height={size * 2}
            priority
            className="size-full object-cover"
          />
        ) : (
          <span aria-hidden className="font-serif text-signal italic" style={{ fontSize: size * 0.5, lineHeight: 1 }}>
            {profile.name[0]}
          </span>
        )}
      </div>
      <span
        className="absolute right-1 bottom-1 size-3.5 rounded-full border-2 border-ink bg-signal"
        title="Available"
        aria-hidden
      />
    </div>
  );
}
