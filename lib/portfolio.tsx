"use server";

import { apiGETFetch, apiPOSTFetch } from "./api";
import { ProjectEnquiryFormProps } from "@/types/forms";
import {
    PortfolioIntroductionProps,
    PortfolioTeamProps,
    ProjectListingProps,
    ProjectProps
} from "@/types/api";

import { buildHeaders } from "./common";

export const getIntroduction = async () => apiGETFetch<PortfolioIntroductionProps>(`portfolio/introduction`);

export const getProjects = async () => apiGETFetch<ProjectListingProps[]>(`projects`);

export const getProject = async (project_url_slug: string) => apiGETFetch<ProjectProps>(`projects/${project_url_slug}`);

export const getTeam = async () => apiGETFetch<PortfolioTeamProps[]>(`portfolio/teams`);

export const submitProjectEnquiryForm = async (formData: ProjectEnquiryFormProps) => apiPOSTFetch<ProjectEnquiryFormProps>(`project/enquiry-form-submit`, {
    headers: await buildHeaders(),
    body: JSON.stringify(formData)
})