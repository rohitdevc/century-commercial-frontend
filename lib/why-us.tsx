"use server";

import { apiGETFetch } from "./api";
import {
    WhyUsHighlightProps,
    WhyUsSectionProps
} from "@/types/api";

export const getHighlights = async () => apiGETFetch<WhyUsHighlightProps[]>(`why-us/highlights`);

export const getSections = async () => apiGETFetch<WhyUsSectionProps[]>(`why-us/sections`);