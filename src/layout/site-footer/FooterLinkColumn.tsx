import Link from "next/link";
import type { LinkGroup } from "@/types/links";

export function FooterLinkColumn({ heading, links }: LinkGroup) {
  return (
    <div>
      <h2 className="mb-4 text-label font-semibold tracking-label text-sage uppercase">
        {heading}
      </h2>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="rounded-sm text-sm/5 text-white/78 transition-colors duration-200 ease-base hover:text-white focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
