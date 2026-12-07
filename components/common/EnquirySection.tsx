"use client";

import Image from "next/image";
import EnquiryFormHTML from "./enquiry-form";

export default function EnquirySection() {
    const basePath = process.env.NEXT_PUBLIC_PATH!.replace(/\/$/, "");

    return (
        <section className="w-full overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="flex w-full flex-col justify-center bg-[#2E080D] px-6 py-12 sm:px-10 lg:px-16 xl:px-24">
                    <div className="mb-8 animate-[fadeInLeft_0.8s_ease-out]">
                        <h5 className="text-2xl font-corporate-s-bold uppercase tracking-wide text-white sm:text-2xl">Enquire Now</h5>
                    </div>
                    <div className="w-full animate-[fadeInRight_0.8s_ease-out]">
                        <EnquiryFormHTML bgColour="#2E080D" textColour="#ffffff" />
                        <div className="mt-7 md:hidden">
                            <a href="tel:+918044334435" className="flex w-full items-center justify-center border border-[#B22942] px-6 py-3 text-sm uppercase tracking-wider text-[#B22942] transition hover:bg-[#B22942] hover:text-white">
                                Call Now
                            </a>
                        </div>
                    </div>
                </div>

                <div className="relative hidden min-h-[450px] w-full md:block lg:min-h-[600px]">
                    <div className="relative h-full w-full">
                        <Image
                        src={`${basePath}/images/GetinTouch.webp`}
                        alt="Century Downtown, Hebbal"
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                        />

                        <div className="absolute bottom-0 left-0 px-6 py-4 bg-black/40 w-full flex items-center gap-5">
                            <Image src={`${basePath}/images/shot-at-site.webp`} alt="Shot at Site" width={100} height={100} className="w-10 h-10" />
                            <p className="font-corporate-s-light text-sm text-white sm:text-base">
                                Century Downtown, Hebbal
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
