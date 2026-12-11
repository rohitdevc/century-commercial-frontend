"use client"

import Image from "next/image"

import { useState } from "react";

import { FaMapMarkerAlt } from "react-icons/fa";
import { LiaArrowRightSolid } from "react-icons/lia";
import { FaEnvelope, FaLinkedinIn } from "react-icons/fa";

import Link from "next/link";
import { Banner, PortfolioIntroductionProps, PortfolioTeamProps, ProjectListingProps } from "@/types/api";

import HeroVideo from "@/components/common/HeroVideo";
import Introduction from "@/components/common/Introduction";
import EnquirySection from "@/components/common/EnquirySection";

type Props = {
    banner: Banner
    introduction: PortfolioIntroductionProps
    projects: ProjectListingProps[]
    teams: PortfolioTeamProps[]
}

export default function PortfolioPage({banner, introduction, projects, teams}: Props) {
    const basePath = process.env.NEXT_PUBLIC_PATH!.replace(/\/$/, "");

    const [activeStatus, setActiveStatus] = useState<string>("All");
    
    const statuses: string[] = [];

    projects.map((project) => {
        if(!statuses.includes(project.project_status)) {
            statuses.push(project.project_status);
        }
    })
    
    const filteredProjects = activeStatus === "All" ? projects : projects.filter((project) => project.project_status === activeStatus);

    return (
        <main>
            <HeroVideo banner={banner} />
            <Introduction introduction={introduction} />
            {
                projects && projects.length > 0 && (
                <section className="w-full bg-white py-10 px-5 sm:px-8 lg:px-16 xl:px-20 flex flex-col gap-10">
                    <div className="mx-auto max-w-[1400px] text-black w-full">
                        <h2 className="uppercase font-corporate-s-bold text-lg lg:text-2xl tracking-[3px]">Our Commercial Spaces</h2>
                    </div>
                    <div className="mb-10 overflow-x-auto">
                        <div role="tablist" aria-label="Filter articles by status" className="flex min-w-max items-center gap-6 sm:gap-20">
                            <button
                                type="button"
                                role="tab"
                                aria-selected={activeStatus === 'All'}
                                onClick={() => setActiveStatus('All')}
                                className={`relative cursor-pointer whitespace-nowrap pb-4 font-corporate-s-regular text-base transition-colors duration-300 sm:text-2xl group ${
                                activeStatus === 'All'
                                    ? "text-[#B22942]"
                                    : "text-gray-600 hover:text-[#B22942]"
                                }`}
                            >
                                All
                                <span className={`absolute bottom-0 left-0 h-[2px] w-full bg-[#B22942] transition-all duration-300 scale-x-0 origin-center group-hover:scale-x-100 ${activeStatus === 'All' ? 'scale-x-100' : ''} `} />
                            </button>
                            {statuses.sort().map((status, key) => (
                            <button
                                key={key}
                                type="button"
                                role="tab"
                                aria-selected={activeStatus === status}
                                onClick={() => setActiveStatus(status)}
                                className={`relative cursor-pointer whitespace-nowrap pb-4 font-corporate-s-regular text-base transition-colors duration-300 sm:text-2xl group ${
                                activeStatus === status
                                    ? "text-[#B22942]"
                                    : "text-gray-600 hover:text-[#B22942]"
                                }`}
                            >
                                {status}

                                <span className={`absolute bottom-0 left-0 h-[2px] w-full bg-[#B22942] transition-all duration-300 scale-x-0 origin-center group-hover:scale-x-100 ${activeStatus === status ? 'scale-x-100' : ''} `} />
                            </button>
                            ))}
                        </div>
                    </div>
                    <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 lg:gap-10">
                        {filteredProjects.map((project, key) => (
                            <Link key={key} href={`/projects/${project.project_url_slug}`} className="group relative block aspect-square w-full bg-gray-200">
                                <Image src={project.project_thumbnail_url} alt={project.project_name}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                className="object-cover"
                                />
                                
                                <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/50" />
                                
                                <div className="absolute right-5 top-5 bg-[#A7B2BB] px-3 py-2 font-corporate-s-light text-xs tracking-[1px] text-black">{project.project_status}</div>
                                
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
                        ))}
                    </div>
                </section>
            )}
            {
                teams && teams.length > 0 && (
                <section className="w-full bg-white py-10 lg:py-15 px-5 sm:px-8 lg:px-16 xl:px-20 flex flex-col gap-10 lg:gap-15">
                    <div className="mx-auto max-w-[1400px] text-black w-full">
                        <h2 className="uppercase font-corporate-s-bold text-2xl tracking-[5px]">Our Team</h2>
                    </div>
                    <div className="space-y-8">
                        <p className="font-corporate-s-regular text-base leading-8 text-gray-700 sm:text-lg lg:text-2xl lg:leading-10">
                            We’d be happy to connect with you. Share your details, and our expert team will help you craft and find your dream office workspace.
                            <br/>
                            You may also reach out to us on <Link href="tel:+918044334455"
                            className="text-[#B22942] transition-colors duration-300 hover:text-[#8f1f35] hover:underline">080 44334455</Link> or <Link href="mailto:commercial@centuryrealestate.in"
                            className="text-[#B22942] transition-colors duration-300 hover:text-[#8f1f35] hover:underline">commercial@centuryrealestate.in</Link>
                        </p>
                    </div>
                    <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10 xl:gap-20">
                        {teams.map((member, key) => (
                        <div key={key} className="flex flex-col items-center overflow-hidden rounded-[30px] bg-white px-5 pb-5 text-center shadow-[0px_0px_10px_0px_rgba(0,0,0,0.5)]">
                            <div className="relative mb-6 aspect-square w-full max-w-[260px] overflow-hidden rounded-2xl">
                                <Image
                                    src={member.team_thumbnail_url}
                                    alt={member.team_name}
                                    fill
                                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 260px"
                                    className="object-cover"
                                />
                            </div>

                            <div className="flex flex-1 flex-col items-center">
                                <h3 className="font-corporate-s-bold text-xl text-black sm:text-xl">{member.team_name}</h3>

                                <p className="mt-2 min-h-[52px] font-corporate-s-regular text-sm leading-6 text-[#383838]">{member.team_designation}</p>

                                {
                                    (member.team_email_address || member.team_linkedin_url) && (
                                    <div className="mt-6 flex items-center gap-2">
                                        {
                                            member.team_email_address && (
                                            <a
                                            href={`mailto:${member.team_email_address}`}
                                            aria-label={`Email ${member.team_name}`}
                                            className="h-10 w-10 text-[#C8C8C8]">
                                                <FaEnvelope size={20} />
                                            </a>
                                        )
                                        }
                                        {
                                            member.team_linkedin_url && (
                                            <a
                                            href={member.team_linkedin_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`${member.team_name} on LinkedIn`}
                                            className="h-10 w-10 text-[#C8C8C8]">
                                                <FaLinkedinIn size={20} />
                                            </a>
                                        )
                                        }
                                    </div>
                                )
                                }
                            </div>
                        </div>
                        ))}
                    </div>
                </section>
            )}
            <EnquirySection />
        </main>
    )
}