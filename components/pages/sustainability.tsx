"use client"

import Image from "next/image"
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from "swiper/modules"

import "swiper/css";
import "swiper/css/pagination";

import { useEffect, useRef, useState } from "react";

import { IoIosArrowDown, IoMdPlay, IoIosArrowRoundBack, IoIosArrowRoundForward } from "react-icons/io";

import parser from 'html-react-parser'
import nl2br from 'nl2br'

import Link from "next/link";
import { Banner, SustainabilityCollaboratorIntroductionProps, SustainabilityCollaboratorProps, SustainabilityInitiativeProps, SustainabilityIntroductionProps, SustainabilityPartnerProps } from "@/types/api";

import Introduction from "@/components/common/Introduction";
import HeroVideo from "@/components/common/HeroVideo";

type Props = {
    banner: Banner
    introduction: SustainabilityIntroductionProps
    initiatives: SustainabilityInitiativeProps[]
    collaborator_introduction: SustainabilityCollaboratorIntroductionProps
    collaborators: SustainabilityCollaboratorProps[]
    partners: SustainabilityPartnerProps[]
}

export default function SustainabilityPage({banner, introduction, initiatives, collaborator_introduction, collaborators, partners}: Props) {
    const basePath = process.env.NEXT_PUBLIC_PATH!.replace(/\/$/, "");

    return (
        <main>
            <HeroVideo banner={banner} />
            <Introduction introduction={introduction} />
            {
                initiatives && initiatives.length > 0 && (
                <section className="w-full bg-white py-10 px-5 sm:px-8 lg:px-16 xl:px-20 flex flex-col gap-15">
                    <div className="mx-auto max-w-[1400px] text-black w-full">
                        <h2 className="uppercase font-corporate-s-bold text-2xl tracking-[5px]">Designing Tomorrow Responsibly</h2>
                    </div>
                    <div className="mx-auto grid max-w-[1200px] lg:max-w-full grid-cols-1 gap-10 md:grid-cols-2 md:gap-15">
                        {initiatives.map((initiative, key) => (
                        <div key={key} className="flex flex-col">
                            <div className="mb-5 flex h-24 w-24">
                                <Image
                                    src={initiative.initiative_icon_url}
                                    alt={initiative.initiative_caption}
                                    width={120}
                                    height={120}
                                    sizes="96px"
                                    className="h-full w-full object-contain"
                                />
                            </div>

                            <h3 className="mb-3 font-corporate-s-demi text-2xl text-black">{initiative.initiative_caption}</h3>

                            <p className="font-corporate-s-regular text-base lg:text-2xl leading-7 text-gray-600 lg:leading-10">{initiative.initiative_description}</p>
                        </div>
                        ))}
                    </div>
                </section>
                )
            }
            {
                collaborator_introduction && collaborators && collaborators.length > 0 && (
                <section className="w-full bg-white py-10 px-5 sm:px-8 lg:px-16 xl:px-20 flex flex-col gap-15">
                    <div className="mx-auto max-w-[1400px] text-black w-full">
                        <h2 className="uppercase font-corporate-s-bold text-2xl tracking-[5px]">{collaborator_introduction.introduction_caption}</h2>
                    </div>
                    <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
                        <Swiper
                            modules={[Autoplay, Pagination]}
                            slidesPerView={1}
                            loop
                            speed={500}
                            autoplay={{
                            delay: 5000,
                            }}
                            pagination={{
                            clickable: true,
                            }}
                            className="sustainability-swiper w-full"
                        >
                            {collaborators.map((collaborator, key) => (
                                <SwiperSlide key={key}>
                                    <div className="relative aspect-square w-full overflow-hidden">
                                    <Image src={collaborator.collaborator_image_url}
                                        alt={collaborator.collaborator_caption}
                                        title={collaborator.collaborator_caption}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        className="object-cover"
                                    />
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        <p className="font-corporate-s-regular text-base leading-8 text-gray-700 sm:text-2xl lg:leading-10">{parser(nl2br(collaborator_introduction.introduction_description))}</p>
                    </div>
                </section>
            )
            }
            {
                partners && partners.length > 0 && (
                <section className="w-full bg-white py-10 px-5 sm:px-8 lg:px-16 xl:px-20 flex flex-col gap-15">
                    <div className="mx-auto max-w-[1400px] text-black w-full">
                        <h2 className="uppercase font-corporate-s-bold text-2xl tracking-[5px]">Our Reputed Partners</h2>
                    </div>
                    <div className="mx-auto max-w-[1400px]">
                        <Swiper
                        modules={[Autoplay]}
                        slidesPerView={1}
                        spaceBetween={20}
                        speed={5000}
                        loop
                        allowTouchMove
                        autoplay={{
                            delay: 0,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: false,
                        }}
                        breakpoints={{
                            640: {
                            slidesPerView: 2,
                            },
                            768: {
                            slidesPerView: 3,
                            },
                            1280: {
                            slidesPerView: 4,
                            },
                        }}
                        className="sustainability-gallery"
                        >
                        {partners.map((partner, key) => (
                            <SwiperSlide key={key}>
                                <div className="relative aspect-[5/2] w-full overflow-hidden">
                                    <Image
                                    src={partner.partner_logo_url}
                                    alt={partner.partner_name}
                                    title={partner.partner_name}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                                    className="object-contain"
                                    />
                                </div>
                            </SwiperSlide>
                        ))}
                        </Swiper>
                    </div>
                </section>
                )
            }
        </main>
    )
}