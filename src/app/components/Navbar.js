"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

const BookingModal = dynamic(() => import("./BookingModal"), { ssr: false });

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    function handleScroll() {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 50);
        frame = 0;
      });
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const links = [
    { name: "Services", href: "/services" },
    { name: "Fleet", href: "/fleet" },
    { name: "FAQ", href: "/faq" },
    { name: "Service Areas", href: "/service-areas" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brand-dark/95 backdrop-blur-md border-b border-border shadow-lg"
          : "bg-brand-dark/85 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <nav className="flex items-center justify-between px-6 py-2 max-w-7xl mx-auto text-brand-cream">
        <Link href="/" aria-label="Niagara Black Limo home" className="flex items-center">
          <Image
            src="/niagara-black-limo-logo.png"
            alt="Niagara Black Limo"
            width={320}
            height={80}
            priority
            className="h-10 w-40 object-contain sm:h-12 sm:w-48"
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest text-brand-light">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-brand-gold transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="tel:+14164545125"
            className="text-sm text-brand-light hover:text-brand-gold transition-colors duration-300"
          >
            +1 (416) 454-5125
          </a>
         <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="border border-brand-gold bg-brand-gold text-brand-dark px-5 py-2 rounded-full uppercase tracking-widest text-xs hover:bg-warm-surface transition-colors"
          >
            Book Now
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-menu"
          className="md:hidden text-brand-gold text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="mobile-navigation-menu"
          className="mobile-menu-enter md:hidden flex flex-col items-center gap-6 py-6 bg-brand-dark border-t border-border"
        >
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm uppercase tracking-widest text-brand-light hover:text-brand-gold"
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="tel:+14164545125"
            className="text-sm text-brand-light hover:text-brand-gold"
          >
            +1 (416) 454-5125
          </a>
          <button
            type="button"
            onClick={() => {
              setModalOpen(true);
              setMenuOpen(false);
            }}
            className="border border-brand-gold bg-brand-gold text-brand-dark px-6 py-2 rounded-full uppercase tracking-widest text-xs hover:bg-warm-surface transition-colors"
          >
            Book Now
          </button>
        </div>
      )}

      {modalOpen && <BookingModal onClose={() => setModalOpen(false)} />}
    </header>
  );
}