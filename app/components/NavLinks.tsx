"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
];

export function NavLinks() {
  const pathname = usePathname();
  return (
    <>
      {links.map(({ href, label }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`rounded-full border-2 px-3.5 py-1 transition ${
              active
                ? "border-white bg-white/90 text-sea shadow-[0_2px_8px_rgba(37,99,235,0.15)]"
                : "border-transparent hover:text-sea"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </>
  );
}
