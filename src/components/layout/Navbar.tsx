"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBars, FaTimes } from "react-icons/fa";

import { siteConfig } from "@/config/siteConfig";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link
          href="/"
          className={`text-2xl font-heading font-extrabold tracking-tighter text-primary`}
        >
          SunGrid <span className="text-secondary font-light">Energy</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-4 lg:gap-8 items-center" role="navigation" aria-label="Main desktop navigation">
          {siteConfig.navMain.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`text-sm tracking-wide font-medium transition-colors hover:text-secondary ${
                pathname === link.href ? "text-secondary" : "text-body"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            className="ml-2 lg:ml-4 px-4 lg:px-8 py-2.5 lg:py-3 bg-primary text-white text-xs lg:text-sm font-medium tracking-wide hover:bg-secondary transition-colors whitespace-nowrap text-center"
          >
            Partner With Us
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          className="lg:hidden text-primary text-2xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div 
          id="mobile-menu"
          className="absolute top-full left-0 w-full bg-white shadow-xl py-6 px-6 lg:hidden flex flex-col gap-6 border-t border-accent/10 max-h-[85vh] overflow-y-auto"
          role="navigation"
          aria-label="Mobile navigation"
        >
          {siteConfig.navMain.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`text-lg font-medium transition-colors ${
                pathname === link.href ? "text-secondary" : "text-primary hover:text-secondary"
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            className="px-6 py-4 w-full bg-primary text-white text-center text-sm font-medium mt-4 tracking-wide"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Partner With Us
          </Link>
        </div>
      )}
    </nav>
  );
}
