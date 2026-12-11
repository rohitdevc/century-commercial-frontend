"use client"

import Image from "next/image"
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from "swiper/modules"

import "swiper/css";
import "swiper/css/pagination";

import parser from 'html-react-parser'
import nl2br from 'nl2br'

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
    return (
        <main>
            <HeroVideo banner={banner} />
            <Introduction introduction={introduction} />
            {
                initiatives && initiatives.length > 0 && (
                <section className="w-full bg-white py-10 px-5 sm:px-8 lg:px-16 xl:px-20 flex flex-col gap-15">
                    <div className="mx-auto max-w-[1400px] text-black w-full">
                        <h2 className="uppercase font-corporate-s-bold text-lg lg:text-2xl tracking-[3px] lg:tracking-[5px]">Designing Tomorrow Responsibly</h2>
                    </div>
                    <div className="mx-auto grid max-w-[1200px] lg:max-w-full grid-cols-1 gap-10 md:grid-cols-2 md:gap-15">
                        {initiatives.map((initiative, key) => (
                        <div key={key} className="flex md:flex-col gap-5 sm:gap-10 md:gap-5 items-start">
                            <div className="md:mb-5 flex w-50 sm:w-30 md:h-24 md:w-24">
                                <Image
                                    src={initiative.initiative_icon_url}
                                    alt={initiative.initiative_caption}
                                    width={120}
                                    height={120}
                                    sizes="96px"
                                    className="h-full w-full object-contain"
                                />
                            </div>
                            <div className="flex flex-col gap-3">
                                <h3 className="font-corporate-s-demi text-lg lg:text-2xl text-black">{initiative.initiative_caption}</h3>

                                <p className="font-corporate-s-regular text-base lg:text-2xl leading-7 text-gray-600 lg:leading-10">{initiative.initiative_description}</p>
                            </div>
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
                        <h2 className="uppercase font-corporate-s-bold text-lg lg:text-2xl tracking-[3px] lg:tracking-[5px]">{collaborator_introduction.introduction_caption}</h2>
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
                        <h2 className="uppercase font-corporate-s-bold text-lg lg:text-2xl tracking-[3px] lg:tracking-[5px]">Our Reputed Partners</h2>
                    </div>
                    <div className="mx-auto w-full max-w-[1400px] min-w-0 overflow-hidden">
                        <Swiper
                        modules={[Autoplay]}
                        slidesPerView={2}
                        spaceBetween={20}
                        speed={5000}
                        loop
                        allowTouchMove
                        autoplay={{
                            delay: 0,
                            disableOnInteraction: true,
                            pauseOnMouseEnter: true,
                        }}
                        breakpoints={
                            {
                                768: {
                                    slidesPerView: 4
                                },
                                1280: {
                                    slidesPerView: 6
                                }
                            }
                        }
                        className="sustainability-gallery w-full">
                        {partners.map((partner, key) => (
                            <SwiperSlide key={key} className="flex items-center justify-center">
                                <div className="relative w-[150px]">
                                    <Image
                                    src={partner.partner_logo_url}
                                    alt={partner.partner_name}
                                    title={partner.partner_name}
                                    width={300}
                                    height={300}
                                    className="object-contain w-full h-auto"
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