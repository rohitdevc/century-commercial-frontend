"use client"

import Image from "next/image";
import Link from "next/link";

import { FaLinkedin, FaInstagram, FaFacebook, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

import { useEffect, useState } from "react";

const footerNavigation = [
  { label: "Why Us", href: "/why-us/" },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "Sustainability", href: "/sustainability/" },
  { label: "Insights", href: "/news/" },
  {
    label: "Disclaimer",
    href: "https://www.centuryrealestate.in/disclaimer",
  },
  {
    label: "T&C",
    href: "https://www.centuryrealestate.in/terms",
  },
  {
    label: "Privacy",
    href: "https://www.centuryrealestate.in/privacy",
  },
];

export default function Footer() {
    const basePath = process.env.NEXT_PUBLIC_PATH!.replace(/\/$/, "");

    const [year, setYear] = useState<number | null>(null);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="w-full">
            {/* Main Footer */}
            <div className="bg-[#F7F7F7] relative">
                <div className="mx-auto flex flex-col lg:flex-row max-w-[1730px] items-center gap-10 lg:gap-20 px-5 py-12 lg:py-15 md:px-8 lg:px-15 xl:px-20">

                    <div className="flex flex-col lg:flex-row gap-5 lg:gap-20">
                        <Image
                            src={`${basePath}/images/century-50-years.webp`}
                            alt="Century 50 Years"
                            width={252}
                            height={100}
                            className="w-[228px] h-[91px]"
                        />
                        <div className="flex flex-col gap-5 max-w-md">
                            <address className="font-corporate-s-regular text-lg lg:text-2xl not-italic leading-relaxed text-[#383838]">
                            No. 3/1 Fourth Floor, J P Techno Park,
                            Millers Road, Bangalore – 560052,
                            Karnataka, India
                            </address>

                            <a href="tel:+918044334435" className="font-corporate-s-light text-lg lg:text-2xl text-[#B22942] underline underline-offset-4">08044334435</a>
                        </div>
                    </div>

                    <div className="flex gap-7">
                        <a href="https://in.linkedin.com/company/century-real-estate-holdings-pvt-ltd" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center font-corporate-s-bold text-base text-[#B22942]"
                        >
                            <FaLinkedin size={25} />
                        </a>
                        <a href="https://www.instagram.com/centuryrealestate" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center font-corporate-s-bold text-base text-[#B22942]"
                        >
                            <FaInstagram size={25} />
                        </a>
                        <a href="https://www.facebook.com/centuryrealestatebangalore/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center font-corporate-s-bold text-base text-[#B22942]"
                        >
                            <FaFacebook size={25} />
                        </a>
                        <a href="https://x.com/centuryblr" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center font-corporate-s-bold text-base text-[#B22942]"
                        >
                            <FaXTwitter size={25} />
                        </a>
                        <a href="https://www.youtube.com/c/CenturyRealEstateHoldingsPvtLtd" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center font-corporate-s-bold text-base text-[#B22942]"
                        >
                            <FaYoutube size={30} />
                        </a>
                    </div>

                    <div className="absolute top-0 right-5">
                        <Image
                        src={`${basePath}/images/GPTW_May25.webp`}
                        alt="Great Place to Work"
                        width={400}
                        height={630}
                        className="h-auto w-20 object-contain"
                        />
                    </div>
                </div>
            </div>

            <div className="bg-[#B22942] px-5 py-5 text-white md:px-8 lg:px-15 xl:px-20 font-corporate-s-regular">
                <div className="mx-auto flex max-w-[1730px] flex-col items-center justify-between gap-5 lg:flex-row">
                    <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start">
                        {footerNavigation.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="text-lg text-white"
                        >
                            {item.label}
                        </Link>
                        ))}
                    </nav>
                    <p className="text-center text-lg text-white lg:text-right">
                        &copy; {year} by Century Real Estate Holdings Pvt. Ltd.
                        All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}