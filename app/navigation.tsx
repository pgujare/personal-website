"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const pages = [
  { href: "/", label: "About" },
  { href: "/writing", label: "Writing & Talks" },
  { href: "/questions", label: "Questions" },
  { href: "/investing", label: "Investing" },
];

export default function Navigation() {
  const path = usePathname();
  const [tapped, setTapped] = useState(false);
  return (
    <header>
      <Link href="/" className="name" data-tapped={tapped}
        onPointerUp={e => {
          if (e.pointerType === "touch" && !matchMedia("(prefers-reduced-motion: reduce)").matches)
            setTapped(true);
        }}
        onAnimationEnd={() => setTapped(false)}>
        <span>Parth Gujare</span>
      </Link>
      <nav aria-label="Main">
        {pages.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
