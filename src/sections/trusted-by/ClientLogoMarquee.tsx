import { cn } from "@/lib/cn";
import type { ClientWordmark } from "./trusted-by.content";

function Arc() {
  return (
    <svg width="50" height="8" viewBox="0 0 52 8" aria-hidden="true">
      <path
        d="M2 7C14 1 34 0 50 3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Triangle() {
  return (
    <svg width="22" height="20" viewBox="0 0 24 22" aria-hidden="true">
      <path
        d="M12 1L23 21H1z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WordmarkRow({
  clients,
  hidden = false,
}: {
  readonly clients: readonly ClientWordmark[];
  readonly hidden?: boolean;
}) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={cn("flex flex-none", hidden && "motion-reduce:hidden")}
    >
      {clients.map((client) => (
        <li
          key={client.name}
          className="flex h-14 w-52 flex-none items-center justify-center gap-2"
        >
          {client.decoration === "triangle" && <Triangle />}
          <span
            role={hidden ? undefined : "img"}
            aria-label={hidden ? undefined : client.name}
            className="flex flex-col items-center leading-none"
          >
            {client.decoration === "arc" && <Arc />}
            <span className={cn("whitespace-nowrap", client.className)}>
              {client.text}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Infinite CSS marquee: the row is rendered twice (the copy is hidden from assistive tech) so the
 * loop is seamless. With reduced motion it rests as one static row, clipped by the same edge fade.
 */
export function ClientLogoMarquee({
  clients,
}: {
  readonly clients: readonly ClientWordmark[];
}) {
  return (
    <div className="w-[936px] max-w-full overflow-hidden mask-fade-x below-md:[--fade:6%]">
      {/* Phones draw the strip at 65% (a 135px cell per logo), so about three logos show at once;
          the loop runs faster by the same factor to keep the board's on-screen pace. */}
      <div className="flex w-max text-white will-change-transform hover:[animation-play-state:paused] motion-safe:animate-marquee below-md:[zoom:0.65] below-md:[animation-duration:25s]">
        <WordmarkRow clients={clients} />
        <WordmarkRow clients={clients} hidden />
      </div>
    </div>
  );
}
