"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";

const BookingModal = dynamic(() => import("./BookingModal"), { ssr: false });

export default function MobileTabBar() {
  const pathname = usePathname();
  const [modalOpen, setModalOpen] = useState(false);

  const tabs = [
    { name: "Home", href: "/", icon: "🏠" },
    { name: "Fleet", href: "/fleet", icon: "🚙" },
  ];

  const tabs2 = [
    { name: "Contact", href: "/contact", icon: "💬" },
  ];

  return (
    <>
      <nav
        className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-soft-black/95 backdrop-blur-md border border-gold/30 rounded-full shadow-lg"
      >
        <div className="flex items-center gap-3 px-7 py-2.5">
          {tabs.map((tab) => {
            const active = pathname === tab.href;
            return (
              <Link
                key={tab.name}
                href={tab.href}
                className={`flex flex-col items-center justify-center gap-0.5 px-4 py-2 rounded-full text-[10px] transition-all duration-300 hover:scale-110 hover:-translate-y-1 active:scale-95 ${
                  active ? "text-gold bg-gold/10" : "text-gray-500"
                }`}
              >
                <span className="text-lg">{tab.icon}</span>
                {tab.name}
              </Link>
            );
          })}

          <button
            type="button"
            aria-label="Open booking form"
            onClick={() => setModalOpen(true)}
            className="flex flex-col items-center justify-center gap-0.5 px-4 py-2 mx-1 rounded-full bg-gold text-black text-[10px] font-medium transition-transform duration-300 hover:scale-105 active:scale-95 shadow-lg"
          >
            <span className="text-lg">📅</span>
            Book
          </button>

          {tabs2.map((tab) => {
            const active = pathname === tab.href;
            return (
              <Link
                key={tab.name}
                href={tab.href}
                className={`flex flex-col items-center justify-center gap-0.5 px-4 py-2 rounded-full text-[10px] transition-all duration-300 hover:scale-110 hover:-translate-y-1 active:scale-95 ${
                  active ? "text-gold bg-gold/10" : "text-gray-500"
                }`}
              >
                <span className="text-lg">{tab.icon}</span>
                {tab.name}
              </Link>
            );
          })}
        </div>
      </nav>

      {modalOpen && <BookingModal onClose={() => setModalOpen(false)} />}
    </>
  );
}