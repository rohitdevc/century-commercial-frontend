"use client"

import Image from "next/image"
import { Swiper, SwiperSlide } from 'swiper/react'
import type { Swiper as SwiperType } from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules"

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import EnquiryFormHTML from "@/components/common/enquiry-form";

import { useEffect, useRef, useState } from "react";

import { IoIosArrowDown, IoMdPlay, IoIosArrowRoundBack, IoIosArrowRoundForward } from "react-icons/io";

import parser from 'html-react-parser'
import nl2br from 'nl2br'

import Link from "next/link";
import { PortfolioIntroductionProps, PortfolioTeamProps, ProjectListingProps } from "@/types/api";

type Props = {
    introduction: PortfolioIntroductionProps
    projects: ProjectListingProps[]
    teams: PortfolioTeamProps[]
}

export default function PortfolioPage({introduction, projects, teams}: Props) {
    const basePath = process.env.NEXT_PUBLIC_PATH!.replace(/\/$/, "");

    return (
        <>
        <Header />
        <main>

        </main>
        <EnquiryFormHTML />
        <Footer />
        </>
    )
}