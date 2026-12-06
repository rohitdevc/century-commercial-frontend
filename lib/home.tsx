"use server";

import { apiGETFetch } from "./api";
import {
    HomeBlockProps,
    HomeBlogProps,
    HomeIntroProps,
    HomeMilestoneProps,
    HomeProjectProps
} from "@/types/api";

export const getIntroduction = async () => apiGETFetch<HomeIntroProps>(`home/introduction`);

export const getMilestones = async () => apiGETFetch<HomeMilestoneProps[]>(`home/milestones`);

export const getBlocks = async () => apiGETFetch<HomeBlockProps[]>(`home/blocks`);

export const getProjects = async () => apiGETFetch<HomeProjectProps[]>(`home/projects`);

export const getBlogs = async () => apiGETFetch<HomeBlogProps[]>(`home/blog`);