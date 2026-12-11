'use client'

import { useState } from "react";
import Link from "next/link";
import HeaderSearch from "./HeaderSearch";
import HeaderAccount from "./HeaderAccount";
import AnnouncementBar from "./AnnouncementBar";
import WishlistHeaderButton from "./WishlistHeaderButton";
import CartHeaderButton from "./CartHeaderButton";

const navLinks = [
  { title: "HOME", href: "/" },
  { title: "SHOP", href: "/shop" },
  { title: "NEW ARRIVALS", href: "/shop?category=new" },
  { title: "CLOTHING", href: "/shop?category=clothing" },
  { title: "ACCESSORIES", href: "/shop?category=accessories" },
  { title: "SALE", href: "/shop?category=sale" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-50 w-full bg-white">
      <AnnouncementBar />

      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">

        <div className="flex h-16 items-center justify-between gap-3 sm:h-20">

          <Link
            href="/"
            className="shrink-0 font-heading text-2xl font-extrabold tracking-tighter sm:text-3xl"
          >
            NOVA<span className="text-neutral-400">.</span>
          </Link>

          <div className="flex shrink-0 items-center gap-3 sm:gap-5">

            <HeaderSearch />

            <HeaderAccount />

            <WishlistHeaderButton />

            <CartHeaderButton />

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex size-9 items-center justify-center text-xl text-neutral-800 transition-colors hover:text-neutral-500 md:hidden"
            >
              <i className={menuOpen ? "ri-close-line" : "ri-menu-line"} />
            </button>

          </div>
        </div>

        <nav className="hidden border-t border-neutral-100 md:block">
          <ul className="flex h-12 items-center justify-center gap-5 lg:gap-9">

            {navLinks.map((link) => (
              <li key={link.title}>
                <Link
                  href={link.href}
                  className={`whitespace-nowrap text-[11px] font-body font-semibold tracking-wider transition-colors hover:text-neutral-500 ${link.title === "SALE"
                      ? "text-red-600"
                      : "text-neutral-800"
                    }`}
                >
                  {link.title}
                </Link>
              </li>
            ))}

          </ul>
        </nav>

        {menuOpen && (
          <nav className="border-t border-neutral-100 py-3 md:hidden">
            <ul className="flex flex-col">

              {navLinks.map((link) => (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-2 py-3 text-xs font-body font-semibold tracking-wider transition-colors hover:bg-neutral-50 ${link.title === "SALE"
                        ? "text-red-600"
                        : "text-neutral-800"
                      }`}
                  >
                    {link.title}
                  </Link>
                </li>
              ))}

            </ul>
          </nav>
        )}

      </div>
    </header>
  );
}
