"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Bookmark, FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function BottomNavbar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Pasal", icon: BookOpen, path: "/", label: "Daptar pasal" },
    { name: "Bookmark", icon: Bookmark, path: "/bookmarks", label: "Pasal disimpen" },
    { name: "Catetan", icon: FileText, path: "/catatan", label: "Catetan ngawulang" },
  ];

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none"
      style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto w-full max-w-lg sm:max-w-xl md:max-w-2xl px-4 sm:px-6 pointer-events-none">
        <nav
          className="w-full bg-brand-kitab-card/95 backdrop-blur-md rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.5)] border border-brand-border/60 py-2.5 px-4 sm:px-6 flex justify-around items-center pointer-events-auto"
          aria-label="Navigasi utama"
        >
          {navItems.map((item) => {
            const isActive =
              item.path === "/"
                ? pathname === "/" || pathname.startsWith("/pasal")
                : pathname === item.path;

            return (
              <Link
                key={item.name}
                href={item.path}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
                className="flex flex-col items-center gap-1 relative px-3 sm:px-4 py-1.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold/50 rounded-xl min-w-[64px]"
              >
                <div className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="activeTabGlow"
                      className="absolute -inset-2 bg-brand-gold/15 rounded-full blur-md"
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    />
                  )}
                  <item.icon
                    size={22}
                    className={`transition-all duration-300 ${
                      isActive
                        ? "text-brand-gold stroke-[2.5px] -translate-y-0.5 scale-110"
                        : "text-brand-text-muted/65 group-hover:text-brand-text-primary"
                    }`}
                  />
                </div>
                <span
                  className={`text-[10px] sm:text-[11px] font-semibold tracking-wide transition-colors duration-300 ${
                    isActive ? "text-brand-brown-primary font-bold" : "text-brand-text-muted/65"
                  }`}
                >
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
