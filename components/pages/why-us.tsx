"use client"

import Image from "next/image"
import { Swiper, SwiperSlide } from 'swiper/react'
import type { Swiper as SwiperType } from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules"

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { useEffect, useRef, useState } from "react";

import { IoIosArrowDown, IoMdPlay, IoIosArrowRoundBack, IoIosArrowRoundForward } from "react-icons/io";

import parser from 'html-react-parser'
import nl2br from 'nl2br'

import Link from "next/link";
import { Banner, WhyUsHighlightProps, WhyUsSectionProps } from "@/types/api";
import HeroVideo from "@/components/common/HeroVideo";

type Props = {
    banner: Banner
    highlights: WhyUsHighlightProps[]
    sections: WhyUsSectionProps[]
}

export default function WhyUsPage({banner, highlights, sections}: Props) {
    const basePath = process.env.NEXT_PUBLIC_PATH!.replace(/\/$/, "");

    return (
        <main>
            <HeroVideo banner={banner} />
            {
                highlights && highlights.length > 0 && (
                <section className="w-full bg-white px-5 py-16 sm:px-8 lg:px-16 xl:px-20 lg:py-20 flex flex-col gap-10">
                    <div className="mx-auto max-w-[1400px] text-center">
                        <h1 className="font-corporate-s-bold text-3xl leading-tight text-black sm:text-4xl lg:text-[42px]">What sets us Apart</h1>
                    </div>
                    <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-x-6 gap-y-15 md:grid-cols-3 w-full">
                        {highlights.map((highlight, key) => (
                        <div key={key} className="group flex flex-col items-center text-center">
                            <div className="relative mb-5 flex h-[105px] w-full items-center justify-center sm:h-[100px]">
                            <Image
                                src={highlight.highlight_icon_url}
                                alt={highlight.highlight_caption}
                                width={150}
                                height={150}
                                sizes="(max-width: 640px) 100px, 150px"
                                className="h-full w-auto max-w-[150px] object-contain"
                            />
                            </div>

                            <p className="font-corporate-s-demi text-sm leading-7 md:leading-8 lg:leading-10 text-black uppercase sm:text-base lg:text-2xl lg:w-xs">{parser(nl2br(highlight.highlight_caption))}</p>
                        </div>
                        ))}
                    </div>
                </section>
                )
            }
            {
                sections && sections.length > 0 && (
                    <section className="relative px-8 lg:px-5 bg-white">
                        {sections.map((section, key) => (
                            <div key={key} className="sticky top-[115px] flex min-h-[calc(100vh-80px)] items-center"
                            style={{
                                zIndex: key + 1,
                            }}>
                                <div className="mx-auto w-full max-w-[1400px] flex gap-10 bg-[#F5F5F5]">
                                    
                                    <div className="w-[70%] h-[85vh] bg-cover bg-center bg-no-repeat" style={{backgroundImage: `url(${section.section_image_url})`}} />

                                    <div className="w-[30%] max-w-[650px] pt-10 px-5">
                                        <h3 className="mb-7 font-corporate-s-bold text-3xl leading-tight text-black lg:text-4xl">
                                            {section.section_caption}
                                        </h3>

                                        <div className="space-y-5 font-corporate-s-light text-base leading-8 text-gray-700 lg:text-xl">
                                            <p>{parser(nl2br(section.section_description))}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </section>
                )
            }
        </main>
    )
}