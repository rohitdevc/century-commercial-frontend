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
import { Banner, HomeBlockProps, HomeBlogProps, HomeIntroProps, HomeMilestoneProps, HomeProjectProps } from "@/types/api";
import EnquirySection from "@/components/common/EnquirySection";
import HeroVideo from "@/components/common/HeroVideo";
import { FaMapMarkerAlt } from "react-icons/fa";
import { LiaArrowRightSolid } from "react-icons/lia";

type Props = {
    banner: Banner
    introduction: HomeIntroProps
    milestones: HomeMilestoneProps[]
    blocks: HomeBlockProps[]
    projects: HomeProjectProps[]
    blogs: HomeBlogProps[]
}

export default function HomePage({banner, introduction, milestones, blocks, projects, blogs}: Props) {
    const basePath = process.env.NEXT_PUBLIC_PATH!.replace(/\/$/, "");

    const [activeProject, setActiveProject] = useState<number | null>(null);

    return (
        <main>
            <HeroVideo banner={banner} />
            {
                introduction && (
                <section className="w-full bg-white px-5 py-16 sm:px-8 lg:px-16 xl:px-20 lg:py-20">
                    <div className="mx-auto max-w-[1400px]">
                        <h1 className="font-corporate-s-bold text-3xl leading-tight text-black sm:text-4xl lg:text-[40px]">
                            {introduction.introduction_caption}
                        </h1>

                        <p className="mt-6 font-corporate-s-regular text-base leading-7 text-[#555555] sm:text-lg lg:text-2xl sm:leading-10">{parser(nl2br(introduction.introduction_description))}</p>
                    </div>
                </section>
                )
            }
            {
                milestones && milestones.length > 0 && (
                <section className="w-full bg-white px-5 py-16 sm:px-8 lg:px-16 xl:px-20 lg:py-15">
                    <div className="mx-auto max-w-[1400px]">
                        <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 lg:gap-8">
                        {
                            milestones.map((milestone, key) => (
                            <div className="flex flex-col items-center text-center gap-7" key={key}>
                                <div className="font-corporate-s-bold text-4xl leading-none text-[#B22942] sm:text-5xl lg:text-5xl">{milestone.milestone_caption}</div>
                                <p className="mt-4 font-corporate-s-light text-sm leading-6 text-[#555555] sm:text-base lg:text-2xl">{parser(nl2br(milestone.milestone_achievement))}</p>
                            </div>
                            ))
                        }
                        </div>
                    </div>
                </section>
                )
            }
            {
                blocks && blocks.length > 0 && (
                <section className="grid w-full grid-cols-1 gap-5 px-5 py-12 sm:px-5 md:grid-cols-2 lg:py-20 bg-white">
                    {
                        blocks.map((block, key) => (
                        <div className="group relative min-h-[400px] overflow-hidden sm:min-h-[400px]" key={key}>
                            <Image
                            src={block.block_image_url}
                            alt={block.block_caption}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                            />

                            <div className="absolute inset-0 transition-colors duration-300 group-hover:bg-[#B22942]" />

                            <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-10 lg:p-12">
                                <div className="max-w-[500px] text-white">
                                    <div className="translate-y-0 transition-transform duration-100 ease-out group-hover:translate-y-0">
                                        <h3 className="font-corporate-s-bold text-2xl uppercase leading-tight tracking-[5px] sm:text-3xl lg:text-2xl">
                                            {block.block_caption}
                                        </h3>

                                        <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-100 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100">
                                            <div className="overflow-hidden">
                                                <p className="mt-4 font-corporate-s-regular text-sm leading-6 sm:text-xl sm:leading-8">
                                                    {parser(nl2br(block.block_description))}
                                                </p>

                                                <Link href="/why-us" className="mt-6 inline-flex items-center rounded-[5px] bg-white px-4 py-2 text-[10px] text-black font-corporate-s-light uppercase tracking-[2px] font-semibold">Learn More</Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                    }
                </section>
            )
            }
            {
                projects && projects.length > 0 && (
                <section className="w-full bg-[#F8F7F7] py-16 lg:py-15 flex flex-col gap-10">
                    <div className="px-5 sm:px-8 lg:px-16 xl:px-20">
                        <div className="mx-auto max-w-[1400px] text-black flex flex-col gap-5">
                            <h2 className="uppercase font-corporate-s-demi text-2xl tracking-[5px]">Featured Projects</h2>
                            <h3 className="font-corporate-s-bold text-3xl leading-tight sm:text-4xl lg:text-6xl">Crafting India’s Next-Gen Workspaces</h3>

                            <p className="font-corporate-s-regular text-base leading-7 text-[#555555] sm:text-lg lg:text-2xl sm:leading-10">Building modern, sustainable work environments that inspire success and growth, backed by a rich 50 year legacy of trust.</p>
                        </div>
                    </div>
                    <div className="w-full px-5 sm:px-8 lg:px-5 flex flex-col md:flex-row">
                        {projects.slice(0, 3).map((project, key) => (
                        <div key={key} onMouseEnter={() => setActiveProject(key)} onMouseLeave={() => setActiveProject(null)} className="group relative min-h-[480px] overflow-hidden transition-all duration-300 ease-in-out sm:min-h-[550px] lg:min-h-[600px]" style={{ flex: activeProject === null ? "1" : activeProject === key ? "2" : "0.7", filter: activeProject !== null && activeProject !== key ? "brightness(0.45)" : "brightness(1)" }}>
                            <Image
                            src={project.project_thumbnail_url}
                            alt={project.project_name}
                            fill
                            sizes="(max-width: 1920px) 100vw, 33vw"
                            className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-colors duration-100 group-hover:bg-transparent" />
                            <div className="absolute inset-0 flex flex-col justify-end p-6 text-white sm:p-8 lg:p-7 xl:p-9">
                                <div className="translate-y-0 transition-transform duration-500 ease-out">
                                    <h3 className="font-corporate-s-light text-2xl leading-tight tracking-[3px] sm:text-3xl lg:text-xl uppercase">
                                    {project.project_name}
                                    </h3>

                                    {/* Hover content */}
                                    <div className="grid grid-rows-[1fr] opacity-100 transition-all duration-100 ease-out md:grid-rows-[0fr] md:opacity-0 md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100 md:group-focus-within:grid-rows-[1fr] md:group-focus-within:opacity-100">
                                        <div className="overflow-hidden">
                                            <div className="pt-4">
                                            <div className="flex items-center gap-2 font-corporate-s-regular text-base">
                                                <FaMapMarkerAlt />
                                                <span>{project.project_location}</span>
                                            </div>

                                            <p className="mt-3 font-corporate-s-regular text-lg leading-6 text-white/90">
                                                {project.project_tagline}
                                            </p>

                                            <Link href={`/projects/${project.project_url_slug}`} className="mt-5 inline-flex items-center gap-2 font-corporate-s-regular text-base uppercase tracking-[5px] text-white transition-all duration-300 hover:gap-4">
                                                <LiaArrowRightSolid size={25} />
                                                Explore
                                            </Link>
                                            </div>
                                        </div>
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
                blogs && blogs.length > 0 && (
                <section className="w-full bg-white py-16 lg:py-15 flex flex-col gap-10">
                    <div className="px-5 sm:px-8 lg:px-16 xl:px-20">
                        <div className="mx-auto max-w-[1400px] text-black flex flex-col gap-5">
                            <h2 className="uppercase font-corporate-s-bold text-2xl tracking-[5px]">Industry News & Insights</h2>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 px-5 sm:px-8 lg:px-5">
                        {blogs.map((blog, key) => (
                        <article key={key} className="group relative aspect-square min-h-[280px] overflow-hidden bg-gray-200">
                            <Image
                            src={blog.blog_thumbnail_url}
                            alt={blog.blog_title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover"
                            />

                            <div className="absolute inset-0 bg-black/30 transition-colors duration-500 group-hover:bg-black/55" />

                            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 lg:p-8">
                                <h3 className="font-corporate-s-regular text-xl leading-snug text-white sm:text-base">
                                    {blog.blog_title}
                                </h3>

                                <div className="mt-5 translate-y-3 opacity-100 transition-all duration-500 ease-out md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100">
                                    <Link
                                    href={`${blog.blog_article_url ? blog.blog_article_url : `/news/${blog.blog_url_slug}`}`}
                                    target={`${blog.blog_article_url ? '_blank' : ''}`}
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center rounded-[5px] bg-white px-4 py-2 text-[10px] text-black font-corporate-s-light uppercase tracking-[2px] font-semibold">
                                    Read More
                                    </Link>
                                </div>
                            </div>
                        </article>
                        ))}

                        <Link href="/news" className="group relative block aspect-square min-h-[280px] overflow-hidden bg-gray-200">
                            <Image
                                src={`${basePath}/images/news.webp`}
                                alt="More blogs"
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="object-cover"
                            />

                            <div className="absolute inset-0 bg-black/30 transition-colors duration-500 group-hover:bg-black/55" />

                            <div className="absolute inset-0 flex items-center justify-center">
                                <h3 className="font-corporate-s-light text-3xl text-white transition-transform duration-500 group-hover:-translate-y-2 sm:text-2xl">
                                More Insights
                                </h3>
                            </div>
                        </Link>
                    </div>
                </section>
            )
            }
            <EnquirySection />
        </main>
    )
}