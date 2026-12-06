"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BiMenuAltRight } from "react-icons/bi";
import { VscClose } from "react-icons/vsc";
import EnquiryPopup from "./EnquiryPopup";

const mainNavigation = [
  { label: "Why Us", href: "/why-us" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Insights", href: "/news" },
];

const sidebarNavigation = [
  { label: "About Us", href: "https://www.centuryrealestate.in/about" },
  { label: "Why Us", href: "/why-us" },
  { label: "Land Proposals", href: "https://www.centuryrealestate.in/land-proposals" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Insights", href: "/news" },
  { label: "Awards", href: "https://www.centuryrealestate.in/awards" },
  { label: "Contact Us", href: "https://www.centuryrealestate.in/contact-us" },
];

export default function Header() {
    const basePath = process.env.NEXT_PUBLIC_PATH!.replace(/\/$/, "");
    
    const [menuOpen, setMenuOpen] = useState(false);

    const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

    return (
        <>
        <header className="left-0 top-0 z-50 w-full bg-[#B22942]/70 px-4 py-5 text-white md:px-8 lg:px-15 xl:px-20">
            <div className="mx-auto flex max-w-[1730px] items-center justify-between">
                <Link href="/" className="relative block w-32 shrink-0 md:w-40 lg:w-48">
                <Image
                    src={`${basePath}/images/logo-white.webp`}
                    alt="Century Commercial"
                    width={207}
                    height={121}
                    className="w-[131px] h-[76px]"
                />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center lg:flex uppercase" aria-label="Main navigation">
                {mainNavigation.map((item) => (
                    <Link
                    key={item.label}
                    href={item.href}
                    className="px-4 py-8 text-lg text-white transition-colors hover:text-white/70 xl:px-7"
                    >
                    {item.label}
                    </Link>
                ))}
                </nav>

                {/* Header Actions */}
                <div className="flex items-center gap-10">
                    <button type="button" className="hidden border border-white bg-white px-7 py-1 text-base text-[#B22942] transition-colors hover:bg-transparent hover:text-white md:inline-flex uppercase font-corporate-s-demi cursor-pointer" onClick={() => setIsEnquiryOpen(true)}>Enquire</button>

                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
                    >
                        <span className={`h-0.5 w-7 bg-white transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
                        <span className={`h-0.5 w-7 bg-white transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
                        <span className={`h-0.5 w-7 bg-white transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
                    </button>

                    <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open full menu" aria-expanded={menuOpen} className="hidden lg:flex cursor-pointer">
                        <BiMenuAltRight size={35} />
                    </button>
                </div>
            </div>

            {/* Full Navigation Sidebar */}
            <div
                className={`fixed right-0 top-0 z-50 h-screen w-full max-w-[420px] bg-[#B22942] p-8 transition-transform duration-500 md:p-12 ${
                menuOpen ? "translate-x-0" : "translate-x-full"
                }`}
            >
                <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="absolute right-6 top-6 rounded-full bg-white text-black hover:bg-[#B22942] transition-colors hover:bg-transparent duration-300 px-5 py-3 text-xs uppercase tracking-widest cursor-pointer"
                >
                <VscClose size={15} />
                </button>

                <nav className="mt-20 flex flex-col gap-6 uppercase" aria-label="Full navigation">
                {sidebarNavigation.map((item) => (
                    <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-corporate-s-regular text-xl text-white transition-opacity hover:opacity-60 md:text-lg"
                    >
                    {item.label}
                    </Link>
                ))}
                </nav>
            </div>

            {/* Sidebar Overlay */}
            {menuOpen && (
                <button
                type="button"
                aria-label="Close navigation overlay"
                onClick={() => setMenuOpen(false)}
                className="fixed inset-0 z-[-1] cursor-default bg-black/50"
                />
            )}
        </header>
        <EnquiryPopup
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        />
        </>
    );
}
