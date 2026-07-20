"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Toggle sticky background
      if (currentScrollY > 80) {
        setIsSticky(true);
        // If scrolling down, slide up. If scrolling up, slide down.
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
          setIsLeaving(true);
        } else {
          setIsLeaving(false);
        }
      } else {
        setIsSticky(false);
        setIsLeaving(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { label: "Work", href: "#portfolio" },
    { label: "About", href: "#about" },
    { label: "Connect", href: "#contact" }
  ];

  return (
    <>
      <header
        className={`w-full left-0 right-0 z-[1000] px-5 lg:px-8 py-4 transition-all duration-300 ${isSticky
            ? `fixed top-0 bg-surface border-b border-border-color shadow-[0_12px_24px_-18px_rgba(0,0,0,0.35)] transition-transform duration-350 ${isLeaving ? "-translate-y-full" : "translate-y-0"
            }`
            : "absolute top-0 bg-transparent border-b border-transparent"
          }`}
      >
        <div className="w-full flex items-center justify-between">
          {/* Logo / Brand Name */}
          <div className="brand">
            <a
              href="#"
              className="font-serif italic font-normal text-lg tracking-[0.06em] text-text-primary hover:opacity-85 transition-opacity"
            >
              Nikhil VT
            </a>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center">
            <ul className="flex items-center gap-5 sm:gap-8 text-[0.875rem] sm:text-[0.9375rem] font-light text-text-secondary">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[999] bg-bg flex flex-col justify-between p-8 pt-24 md:hidden"
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="navigation is-open">
              <ul className="flex flex-col gap-6 text-[1.125rem] font-light text-text-secondary">
                {navLinks.map((link, idx) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="hover:text-text-primary transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="text-[10px] tracking-[0.2em] text-text-secondary uppercase">
              Nikhil VT • Portfolio 2026
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
