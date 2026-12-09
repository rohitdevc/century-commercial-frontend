"use client"

import Image from "next/image"

import { useEffect, useRef, useState } from "react";

import { IoIosArrowDown, IoMdPlay, IoIosArrowRoundBack, IoIosArrowRoundForward } from "react-icons/io";

import parser from 'html-react-parser'
import nl2br from 'nl2br'

import Link from "next/link";
import { BlogProps } from "@/types/api";

import dayjs from 'dayjs'

type Props = {
    blog: BlogProps
}

export default function BlogPage({blog}: Props) {
    const basePath = process.env.NEXT_PUBLIC_PATH!.replace(/\/$/, "");

    return (
        <main className="bg-white pt-30 text-black">
            <section className="w-full px-4 py-16 md:px-8 lg:px-15 xl:px-20 flex flex-col gap-5 lg:gap-7">
                {
                    blog.blog_published_date && (
                    <span className="mb-3 font-corporate-s-bold text-base text-black">
                        {dayjs(blog.blog_published_date).format('MMMM D, YYYY')}
                    </span>
                )
                }
                <h1 className="font-corporate-s-bold text-2xl lg:text-4xl">{blog.blog_title}</h1>
                {
                    blog.banner_image_url && (
                    <div className="w-full h-[75vh]">
                        <Image src={blog.banner_image_url} alt={blog.blog_title} width={1920} height={1080} className="w-full h-full object-contain" loading="eager" />
                    </div>
                )
                }
                <div className="w-full text-lg lg:text-2xl leading-5 lg:leading-8 flex flex-col gap-5 blog_content">{parser(blog.blog_content)}</div>
            </section>
        </main>
    )
}