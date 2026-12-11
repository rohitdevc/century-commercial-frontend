"use client"

import Image from "next/image"

import { useState } from "react";

import Link from "next/link";
import { Banner, BlogListingProps } from "@/types/api";
import dayjs from 'dayjs'

import HeroVideo from "@/components/common/HeroVideo";
import { LiaArrowRightSolid } from "react-icons/lia";

type Props = {
    banner: Banner
    blogs: BlogListingProps[]
}

export default function BlogListingPage({banner, blogs}: Props) {
    const basePath = process.env.NEXT_PUBLIC_PATH!.replace(/\/$/, "");

    const [activeCategory, setActiveCategory] = useState<string>("All");

    const categories: string[] = [];

    blogs.map((blog) => {
        if(!categories.includes(blog.category_name)) {
            categories.push(blog.category_name);
        }
    })
    
    const filteredPosts = activeCategory === "All" ? blogs : blogs.filter((blog) => blog.category_name === activeCategory);

    return (
        <main className="bg-white">
            <HeroVideo banner={banner} />
            {
                blogs && blogs.length > 0 && (
                <section className="w-full px-4 py-10 md:px-8 lg:px-15 xl:px-20">
                    <div className="mx-auto flex flex-col max-w-[1400px] gap-8">
                        <div>
                            <h1 className="font-corporate-s-bold text-3xl leading-tight tracking-wide text-black sm:text-4xl">Our Buzzing Newsroom</h1>
                        </div>
                        <div className="mb-10 overflow-x-auto">
                            <div role="tablist" aria-label="Filter articles by category" className="flex min-w-max items-center gap-6 sm:gap-20">
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={activeCategory === 'All'}
                                    onClick={() => setActiveCategory('All')}
                                    className={`relative cursor-pointer whitespace-nowrap pb-4 font-corporate-s-regular text-base transition-colors duration-300 sm:text-2xl group ${
                                    activeCategory === 'All'
                                        ? "text-[#B22942]"
                                        : "text-gray-600 hover:text-[#B22942]"
                                    }`}
                                >
                                    All
                                    <span className={`absolute bottom-0 left-0 h-[2px] w-full bg-[#B22942] transition-all duration-300 scale-x-0 origin-center group-hover:scale-x-100 ${activeCategory === 'All' ? 'scale-x-100' : ''} `} />
                                </button>
                                {categories.map((category, key) => (
                                <button
                                    key={key}
                                    type="button"
                                    role="tab"
                                    aria-selected={activeCategory === category}
                                    onClick={() => setActiveCategory(category)}
                                    className={`relative cursor-pointer whitespace-nowrap pb-4 font-corporate-s-regular text-base transition-colors duration-300 sm:text-2xl group ${
                                    activeCategory === category
                                        ? "text-[#B22942]"
                                        : "text-gray-600 hover:text-[#B22942]"
                                    }`}
                                >
                                    {category}

                                    <span className={`absolute bottom-0 left-0 h-[2px] w-full bg-[#B22942] transition-all duration-300 scale-x-0 origin-center group-hover:scale-x-100 ${activeCategory === category ? 'scale-x-100' : ''} `} />
                                </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-8 sm:gap-8 md:grid-cols-2 xl:grid-cols-3">
                        {filteredPosts.map((blog, key) => (
                            <article
                            key={key}
                            className="flex h-full flex-col overflow-hidden border border-[#ddd] p-5"
                            >
                            {
                                blog.blog_published_date && (
                                <span className="mb-3 font-corporate-s-regular text-base text-black">
                                    {dayjs(blog.blog_published_date).format('MMMM D, YYYY')}
                                </span>
                            )
                            }

                            <div className="relative mb-5 aspect-[16/10] w-full">
                                <Image
                                src={blog.blog_thumbnail_url}
                                alt={blog.blog_title}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="object-cover transition-transform duration-500 hover:scale-105"
                                />
                            </div>

                            <h3 className="mb-4 font-corporate-s-demi text-xl leading-snug text-black sm:text-2xl">{blog.blog_title}</h3>

                            {
                                blog.meta_description && (
                                <p className="mb-4 flex-grow font-corporate-s-regular text-sm leading-7 text-gray-[#9C9C9C] sm:text-lg">
                                    {blog.meta_description}
                                </p>
                            )
                            }

                            <a href={`${blog.blog_article_url ? blog.blog_article_url : `${basePath}/news/${blog.blog_url_slug}`}`}
                                target={`${blog.blog_article_url ? '_blank' : ''}`}
                                rel="noopener noreferrer"
                                className="mt-auto inline-flex w-fit items-center gap-3 font-corporate-s-regular text-lg text-black">
                                <LiaArrowRightSolid size={25} />
                                <span>Read More</span>
                            </a>
                            </article>
                        ))}
                        </div>

                        {filteredPosts.length === 0 && (
                        <p className="py-5 text-center font-corporate-s-regular text-gray-500">
                            No posts found in this category.
                        </p>
                        )}
                    </div>
                </section>
            )
            }
            <section className="w-full px-4 py-10 md:px-8 lg:px-15 xl:px-20">
                <div className="mx-auto flex flex-col max-w-[1400px] gap-8">
                    <div>
                        <h2 className="font-corporate-s-bold text-3xl uppercase leading-tight tracking-wide text-black sm:text-4xl">Media Relations</h2>
                    </div>

                    <div className="space-y-8">
                        <p className="font-corporate-s-regular text-base leading-8 text-gray-700 sm:text-lg lg:text-2xl lg:leading-10">
                            Our Public Relations team loves collaborating with media
                            professionals from around the world, to share our unique and
                            compelling stories.
                            <br/>
                            If you’re a member of the media and would like to get in touch with
                            us, please write to us at:{" "}
                            <Link href="mailto:corp.comm@centuryrealestate.in"
                            className="text-[#B22942] transition-colors duration-300 hover:text-[#8f1f35] hover:underline">corp.comm@centuryrealestate.in</Link>
                        </p>
                    </div>
                </div>
            </section>
        </main>
    )
}