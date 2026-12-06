"use server";

import { apiGETFetch } from "./api";
import {
    BlogListingProps,
    BlogProps
} from "@/types/api";

export const getBlogs = async () => apiGETFetch<BlogListingProps[]>(`blog`);

export const getBlog = async (blog_url_slug: string) => apiGETFetch<BlogProps>(`blog/${blog_url_slug}`);