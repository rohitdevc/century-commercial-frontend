"use client"

import Image from "next/image"
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from "swiper/modules"

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { useRef, useState } from "react";

import { FaChevronLeft, FaChevronRight, FaPlus, FaMinus, FaMapMarkerAlt } from "react-icons/fa";
import { LiaArrowRightSolid } from "react-icons/lia";

import parser from 'html-react-parser'
import nl2br from 'nl2br'

import Link from "next/link";
import { ProjectListingProps, ProjectProps } from "@/types/api";
import { BsDownload } from "react-icons/bs";
import EnquiryPropertyFormHTML from "@/components/common/enquiry-property-form";
import scrollWithOffset from "@/components/utils/scrollWithOffset";

type Props = {
    project: ProjectProps
    projects: ProjectListingProps[]
}

export default function ProjectPage({project, projects}: Props) {
    const basePath = process.env.NEXT_PUBLIC_PATH!.replace(/\/$/, "");

    const enquiryForm = useRef<HTMLDivElement>(null);

    const [FAQActiveIndex, setFAQActiveIndex] = useState<number | null>(0);

    const [highlightActiveIndex, setHighlightActiveIndex] = useState<number | null>(-1);

    const toggleHighlight = (index: number) => {
        setHighlightActiveIndex((current) => (current === index ? null : index));
    }

    const toggleFAQ = (index: number) => {
        setFAQActiveIndex((current) => (current === index ? null : index));
    }

    return (
        <main className="bg-white">
            <section className="w-full overflow-hidden flex h-screen bg-cover bg-no-repeat bg-center relative" style={{backgroundImage: `url(${project.banner_image_url})`}}>
                <div className="absolute bottom-0 left-0 right-0 bg-primary-50 text-white p-6 sm:px-12 hidden sm:block bg-[#B22942AD]">
					<div className="container px-4 sm:px-6 md:px-8 lg:px-10 mx-auto">
						<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 text-center sm:text-left font-corporate-s font-light">
							<div className="text-center">
								<p className="text-2xl sm:text-3xl leading-[1.55]">{project.project_name}</p>
								<p className="text-sm">Project Name</p>
							</div>

							<div className="text-center">
								<p className="text-2xl sm:text-3xl leading-[1.55]">{project.project_location}</p>
								<p className="text-sm">Location</p>
							</div>

							<div className="text-center">
								<p className="text-2xl sm:text-3xl leading-[1.55]">{project.project_status}</p>
								<p className="text-sm">Project Status</p>
							</div>
						</div>
					</div>
				</div>
                <div className="absolute bottom-0 left-0 right-0 text-white p-0 sm:px-12 block sm:hidden">
					<div className="px-3 py-4 bg-gradient-to-t from-black/80 to-transparent">
						<span className="text-[24px] sm:text-3xl font-corporate-s-demi leading-[1.55]">{project.project_name}</span>
						<p className="text-[16px] font-corporate-s-regular">Project Name</p>
					</div>
					<div className="py-8 bg-[#B22942AD]/80">
						<div className="container px-4 sm:px-6 md:px-8 lg:px-10 mx-auto">
							<div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-center sm:text-left font-corporate-s font-light">
								<div className="text-center">
									<p className="text-[16px] font-corporate-s-demi sm:text-3xl leading-[1.55]">{project.project_location}</p>
									<p className="text-[12px] sm:text-sm font-corporate-s-regular">Location</p>
								</div>

								<div className="sm:text-center">
									<p className="text-[16px] font-corporate-s-demi sm:text-3xl leading-[1.55]">{project.project_status}</p>
									<p className="text-[12px] sm:text-sm font-corporate-s-regular">Project Status</p>
								</div>
							</div>
						</div>
					</div>
				</div>
            </section>
            <section className="py-10 sm:py-12 md:py-15 px-5 sm:px-8 lg:px-16 xl:px-20">
                {
                    project.project_description && (
                        <div className="flex flex-col gap-5">
                            <h6 className="font-corporate-s-bold text-[#212529] tracking-[5px] uppercase text-2xl">About the Development</h6>
                            <div className="text-[#383838] leading-[1.7] text-[15px] sm:text-[24px] font-corporate-s-light sm:font-corporate-s-regular">
                                <p>{parser(nl2br(project.project_description))}</p>
                            </div>
                        </div>
                )
                }
                {
                    project.project_brochure && (
                    <button className="group/button relative overflow-hidden bg-primary border-primary backdrop-blur-lg text-white transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-xl hover:shadow-gray-600/50 border w-fit cursor-pointer bg-[#B22942] px-5 py-4 rounded-3xl uppercase mt-5 flex gap-5" onClick={() => scrollWithOffset(enquiryForm)}>
                        <span className="text-white text-sm">Download Brochure</span>
                        <BsDownload className="text-white group-hover/button:animate-bounce text-md" />
                        <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-13deg)_translateX(-100%)] group-hover/button:duration-2000 group-hover/button:[transform:skew(-13deg)_translateX(100%)]">
                            <div className="relative h-full w-10 bg-white/20"></div>
                        </div>
                    </button>
                )
                }
			</section>
            {
                project.details_data && project.details_data.length > 0 && (
                <section className="w-full py-10 sm:py-12 md:py-15 px-5 sm:px-8 lg:px-16 xl:px-20 flex flex-col gap-10">
                    <h6 className="font-corporate-s-bold text-[#212529] tracking-[3px] lg:tracking-[5px] uppercase text-lg lg:text-2xl">Project Details</h6>
                    <div className="grid grid-cols-2 gap-1 sm:gap-5 md:gap-8 lg:grid-cols-3">
                        {project.details_data.map((detail, key) => (
                        <div key={key}>
                            <div className="group relative flex flex-col items-center gap-4 rounded-none p-2 py-8 transition-all duration-300 bg-[#F2F2F2] hover:bg-[#B22942] sm:flex-row sm:rounded-md sm:p-5 md:p-8 ease-in-out hover:scale-110">
                                <div className="relative flex w-auto shrink-0 items-center justify-center md:w-[30%]">
                                    <Image
                                    src={detail.title_icon}
                                    alt={detail.title}
                                    width={70}
                                    height={70}
                                    className="block h-[55px] w-[55px] object-contain transition-opacity duration-300 group-hover:hidden sm:h-[65px] sm:w-[65px]"
                                    />
                                    <Image
                                    src={detail.title_white_icon}
                                    alt={detail.title}
                                    aria-hidden="true"
                                    width={70}
                                    height={70}
                                    className="hidden h-[55px] w-[55px] object-contain transition-opacity duration-300 group-hover:block sm:h-[65px] sm:w-[65px]"
                                    />
                                </div>

                                <div className="flex flex-col items-center justify-center">
                                    <span className="font-corporate-s-bold text-sm leading-[1.4] text-[#B22942] sm:text-base md:text-[22px] sm:text-black">
                                    {detail.value}
                                    </span>

                                    <span className="mt-1 font-corporate-s-regular text-sm text-black transition-colors duration-300 group-hover:text-white md:text-base">
                                    {detail.title}
                                    </span>
                                </div>
                            </div>
                        </div>
                        ))}
                    </div>
                </section>
            )
            }
            {
                project.highlights_data && project.highlights_data.length > 0 && (
                <section className="w-full py-10 sm:py-12 md:py-15 px-5 sm:px-8 lg:px-16 xl:px-20 flex flex-col gap-10">
                    <h6 className="font-corporate-s-bold text-[#212529] tracking-[3px] lg:tracking-[5px] uppercase text-lg lg:text-2xl">Project Highlights, Features & Amenities</h6>
                    <div className="grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
                        {project.highlights_data.map((highlight, key) => (
                        <div key={key} className="h-full min-w-0" onClick={(event) => { if (!window.matchMedia("(hover: none)").matches) return; toggleHighlight(key);}}>
                            <div className="group h-full w-full [perspective:1000px] rounded-md overflow-hidden">
                                <div className={`relative h-full min-h-[125px] w-full transition-transform duration-700 ease-in-out [transform-style:preserve-3d] group-hover:[transform:rotateY(-180deg)] group-focus-within:[transform:rotateY(-180deg)] ${highlightActiveIndex === key ? '[transform:rotateY(-180deg)]' : ''} sm:min-h-[190px]`}>
                                    <div className="absolute inset-0 flex h-full flex-col items-center justify-center bg-[#f1f1f1] p-2 [backface-visibility:hidden] sm:p-4">
                                        <div className="mb-2 flex h-9 items-center justify-center sm:mb-4 sm:h-[50px]">
                                            <Image
                                            src={highlight.highlight_icon}
                                            alt={highlight.highlight_caption}
                                            aria-hidden="true"
                                            width={50}
                                            height={50}
                                            className="hidden h-9 w-auto max-w-10 object-contain sm:block sm:h-[50px]"
                                            />
                                            <Image
                                            src={highlight.highlight_icon}
                                            alt={highlight.highlight_caption}
                                            aria-hidden="true"
                                            width={50}
                                            height={50}
                                            className="block h-6 w-auto max-w-10 object-contain sm:hidden"
                                            />
                                        </div>

                                        <p className="text-center font-corporate-s-regular text-sm leading-tight sm:text-base text-black">
                                            {highlight.highlight_caption}
                                        </p>
                                    </div>

                                    <div className="absolute inset-0 flex h-full items-center justify-center overflow-hidden bg-cover bg-center p-2 text-center text-white [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-4"
                                    style={{
                                        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("${highlight.highlight_thumbnail}")`,
                                    }}>
                                        <p className="font-corporate-s-regular text-sm text-white sm:text-2xl">
                                            {highlight.highlight_caption}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        ))}
                    </div>
                </section>
            )
            }
            {
                project.gallery_data && project.gallery_data.length > 0 && (
                <section className="w-full py-10 sm:py-12 md:py-15 flex flex-col gap-10">
                    <h6 className="font-corporate-s-bold text-[#212529] tracking-[3px] lg:tracking-[5px] uppercase text-lg lg:text-2xl text-center">Gallery</h6>
                    <div className="relative mt-2 w-full">
                        <Swiper
                        modules={[Navigation]}
                        centeredSlides
                        slidesPerView={1.3}
                        spaceBetween={0}
                        loop
                        speed={600}
                        watchSlidesProgress
                        navigation={{
                            prevEl: ".project-gallery-prev",
                            nextEl: ".project-gallery-next",
                        }}
                        breakpoints={{
                            768: {
                                slidesPerView: 1.3,
                            },
                            1280: {
                                slidesPerView: 1.7,
                            },
                        }}
                        className="project-gallery">
                            {[...project.gallery_data, ...project.gallery_data, ...project.gallery_data].map((image, key) => (
                                <SwiperSlide key={key}>
                                    <div className="single_slide">
                                        <div className="group relative h-full w-full overflow-hidden">
                                        <Image
                                            src={image.gallery_image}
                                            alt={image.gallery_caption}
                                            title={image.gallery_caption}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 768px) 80vw, 60vw"
                                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        <button
                            type="button"
                            aria-label="Previous slide"
                            className="project-gallery-prev absolute left-2 top-1/2 z-20 h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#B22942] flex sm:left-8 sm:h-12 sm:w-12 lg:left-52">
                            <FaChevronLeft className="h-5 w-5" />
                        </button>

                        <button
                            type="button"
                            aria-label="Next slide"
                            className="project-gallery-next absolute right-2 top-1/2 z-20 h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#B22942] flex sm:right-8 sm:h-12 sm:w-12 lg:right-52">
                            <FaChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </section>
                )
            }
            {
                project.partners_data && project.partners_data.length > 0 && (
                <section className="w-full py-10 sm:py-12 md:py-15 px-5 sm:px-8 lg:px-16 xl:px-20 flex flex-col gap-10">
                    <h6 className="font-corporate-s-bold text-[#212529] tracking-[3px] lg:tracking-[5px] uppercase text-lg lg:text-2xl">Our Reputed Partners</h6>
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
                        {project.partners_data.map((partner, key) => (
                            <SwiperSlide key={key} className="flex items-center justify-center">
                                <div className="relative w-[150px]">
                                    <Image
                                    src={partner.partner_logo}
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
            {
                project.landmarks_data && project.landmarks_data.length > 0 && (
                <section className="w-full py-10 sm:py-12 md:py-15 px-5 sm:px-8 lg:px-16 xl:px-20 flex flex-col gap-10">
                    <h6 className="font-corporate-s-bold text-[#212529] tracking-[3px] lg:tracking-[5px] uppercase text-lg lg:text-2xl">Location</h6>
                    <div className="bg-white p-0 pt-4 sm:p-6">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <div className="relative pt-4 sm:pt-0 order-2 w-full max-w-full sm:order-1 flex flex-col gap-5">
                                <h3 className="sticky top-0 z-10 mb-4 bg-white text-2xl font-corporate-s-regular font-semibold text-black">
                                    Proximity
                                </h3>

                                <ul className="m-0 space-y-3 md:border-r border-gray-300 pr-4 text-gray-700">
                                    {project.landmarks_data.map((landmark, key) => (
                                    <li key={key} className="flex justify-between gap-4 font-corporate-s-regular text-sm sm:text-lg text-[#6E6E6E] transform-all duration-300 hover:translate-x-1 hover:text-black">
                                        <span>{landmark.landmark_name}</span>
                                        <span className="shrink-0">{landmark.landmark_distance}</span>
                                    </li>
                                    ))}
                                </ul>
                            </div>

                            {
                                project.project_google_maps_embed_url && (
                                <div className="relative order-1 max-h-[300px] w-full max-w-full overflow-hidden sm:order-2 sm:max-h-[500px]">
                                    <iframe
                                        title={project.project_name}
                                        src={project.project_google_maps_embed_url}
                                        width="100%"
                                        height="500"
                                        loading="lazy"
                                        allowFullScreen
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="h-[300px] w-full border-0 sm:h-[500px]"
                                    />
                                </div>
                            )
                            }
                        </div>
                    </div>
                </section>
            )
            }
            {
                project.faqs_data && project.faqs_data.length > 0 && (
                <section className="w-full py-10 sm:py-12 md:py-15 px-5 sm:px-8 lg:px-16 xl:px-20 flex flex-col gap-10">
                    <h6 className="font-corporate-s-bold text-[#212529] tracking-[3px] lg:tracking-[5px] uppercase text-lg lg:text-2xl">FAQ</h6>
                    <div>
                        {project.faqs_data.map((faq, index) => {
                        const isOpen = FAQActiveIndex === index;

                        return (
                            <div key={index} className="border-b border-black py-5">
                                <button type="button" onClick={() => toggleFAQ(index)} aria-expanded={isOpen} aria-controls={`faq-answer-${index}`} className="flex w-full cursor-pointer items-center justify-between gap-5 text-left">
                                    <span className="font-corporate-s-regular text-[15px] text-black sm:text-2xl">{faq.faq_question}</span>

                                    <span className="flex shrink-0 items-center justify-center text-[#B22942]">
                                    {isOpen ? (
                                        <FaMinus className="h-4 w-4 sm:h-5 sm:w-5" />
                                    ) : (
                                        <FaPlus className="h-4 w-4 sm:h-5 sm:w-5" />
                                    )}
                                    </span>
                                </button>

                                <div aria-hidden={!isOpen} className={`grid transition-all duration-500 ease-in-out ${
                                    isOpen
                                        ? "grid-rows-[1fr] opacity-100"
                                        : "grid-rows-[0fr] opacity-0"
                                    }`}>
                                    <div className="overflow-hidden">
                                        <p className="pt-4 font-corporate-s-regular text-[15px] leading-7 text-[#929295] sm:text-xl sm:text-[#383838]">
                                            {faq.faq_answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                        })}
                    </div>
                </section>
            )
            }
            <section className="w-full overflow-hidden" ref={enquiryForm}>
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    <div className="flex w-full flex-col justify-center bg-[#2E080D] px-6 py-12 sm:px-10 lg:px-16 xl:px-24">
                        <div className="mb-8 animate-[fadeInLeft_0.8s_ease-out]">
                            <h5 className="text-2xl font-corporate-s-bold uppercase tracking-wide text-white sm:text-2xl">Enquire Now</h5>
                        </div>
                        <div className="w-full">
                            <EnquiryPropertyFormHTML project={project} />
                        </div>
                    </div>
    
                    <div className="relative hidden min-h-[450px] w-full md:block lg:min-h-[600px]">
                        <div className="relative h-full w-full">
                            <Image
                            src={project.project_thumbnail_url}
                            alt={`${project.project_name}, ${project.project_location}`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                            />
    
                            <div className="absolute bottom-0 left-0 px-6 py-4 bg-black/40 w-full flex items-center gap-5">
                                <Image src={`${basePath}/images/shot-at-site.webp`} alt="Shot at Site" width={100} height={100} className="w-10 h-10" />
                                <p className="font-corporate-s-light text-sm text-white sm:text-base">
                                    {project.project_name}, {project.project_location}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="w-full py-10 sm:py-12 md:py-15 px-5 sm:px-8 lg:px-16 xl:px-20 flex flex-col gap-10">
                <h6 className="font-corporate-s-bold text-[#212529] tracking-[5px] uppercase text-2xl">Similar Projects</h6>
                <div className="mx-auto w-full max-w-[1400px] min-w-0 overflow-hidden">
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
                        pauseOnMouseEnter: true,
                    }}
                    breakpoints={{
                        768: {
                        slidesPerView: 2,
                        },
                        1280: {
                        slidesPerView: 3,
                        }
                    }}>
                    {
                        projects.filter(x => x.project_name != project.project_name).slice(0, 10).map((project, key) => (
                            <SwiperSlide key={key}>
                                <Link href={`/projects/${project.project_url_slug}`} className="group relative block aspect-square w-full bg-gray-200 overflow-hidden">
                                    <Image
                                    src={project.project_thumbnail_url}
                                    alt={project.project_name}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                                    />

                                    <div className="absolute inset-0 bg-black/30 transition-colors duration-500 group-hover:bg-black/70" />

                                    <div className="absolute right-5 top-5 bg-[#A7B2BB] px-3 py-2 text-xs text-black font-corporate-s-light tracking-[1px]">{project.project_status}</div>

                                    <div className="absolute inset-0 flex flex-col justify-end p-5 text-white lg:p-8">
                                        <div>
                                            <h3 className="font-corporate-s-light text-xl uppercase leading-tight tracking-[3px]">{project.project_name}</h3>
                                            
                                            <div className="grid grid-rows-[1fr] opacity-100 transition-all duration-500 ease-out md:grid-rows-[0fr] md:opacity-0 md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100 md:group-focus-visible:grid-rows-[1fr] md:group-focus-visible:opacity-100">
                                                <div className="overflow-hidden">
                                                    <div className="pt-4">
                                                        <div className="flex items-center gap-2 font-corporate-s-regular text-sm lg:text-base">
                                                            <FaMapMarkerAlt />
                                                            <span>{project.project_location}</span>
                                                        </div>
                                                        
                                                        <p className="mt-3 font-corporate-s-regular text-base leading-6 text-white/90 lg:text-lg">{project.project_tagline}</p>
                                                        
                                                        <div className="mt-5 inline-flex items-center gap-2 font-corporate-s-bold text-sm uppercase tracking-[2px] text-white transition-all duration-300 hover:gap-4 lg:text-base">
                                                            <LiaArrowRightSolid size={25} />
                                                            Explore
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </SwiperSlide>
                        ))
                    }
                    </Swiper>
                </div>
            </section>
        </main>
    )
}