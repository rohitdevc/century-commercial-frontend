"use client"

import Image from "next/image"

import parser from 'html-react-parser'
import nl2br from 'nl2br'

import { Banner, WhyUsHighlightProps, WhyUsSectionProps } from "@/types/api";
import HeroVideo from "@/components/common/HeroVideo";

type Props = {
    banner: Banner
    highlights: WhyUsHighlightProps[]
    sections: WhyUsSectionProps[]
}

export default function WhyUsPage({banner, highlights, sections}: Props) {
    return (
        <main className="bg-white">
            <HeroVideo banner={banner} />
            {
                highlights && highlights.length > 0 && (
                <section className="w-full bg-white px-5 py-10 sm:px-8 lg:px-16 xl:px-20 lg:py-20 flex flex-col gap-10">
                    <div className="mx-auto max-w-[1400px] text-center">
                        <h1 className="font-corporate-s-bold text-2xl leading-tight text-black lg:text-[42px]">What sets us Apart</h1>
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
                                className="h-full w-auto max-w-[75px] lg:max-w-[150px] object-contain"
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
                            <div key={key} className="md:sticky top-[10px] md:top-[80px] lg:top-[130px] flex items-center mb-5 md:mb-0"
                            style={{
                                zIndex: key + 1,
                            }}>
                                <div className="mx-auto w-full max-w-[1400px] flex flex-col md:flex-row gap-5 xl:gap-10 bg-[#F5F5F5] md:min-h-[calc(100vh-70px)]">
                                    
                                    <div className="w-full h-[280px] md:h-[300px] lg:w-[60%] xl:w-[70%] lg:h-[80vh] xl:h-[85vh] bg-cover bg-center bg-no-repeat flex items-end px-5 py-2 lg:py-5" style={{backgroundImage: `url(${section.section_image_url})`}}>
                                        <h3 className="md:hidden lg:block xl:hidden font-corporate-s-bold text-2xl leading-tight text-white">
                                            {section.section_caption}
                                        </h3>
                                    </div>

                                    <div className="w-full lg:w-[40%] xl:w-[30%] max-w-[650px] pt-10 lg:pt-0 px-5 max-h-[calc(100vh-70px)] overflow-y-auto">
                                        <h3 className="hidden md:block lg:hidden xl:block mb-3 md:mb-7 font-corporate-s-bold text-3xl leading-tight text-black lg:text-4xl">
                                            {section.section_caption}
                                        </h3>

                                        <div className="space-y-5 font-corporate-s-light text-sm md:text-base leading-7 md:leading-8 text-gray-700 lg:text-lg xl:text-xl">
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