"use server";

import { apiGETFetch } from "./api";
import {
    SustainabilityCollaboratorIntroductionProps,
    SustainabilityCollaboratorProps,
    SustainabilityInitiativeProps,
    SustainabilityIntroductionProps,
    SustainabilityPartnerProps
} from "@/types/api";

export const getIntroduction = async () => apiGETFetch<SustainabilityIntroductionProps>(`sustainability/introduction`);

export const getInitiatives = async () => apiGETFetch<SustainabilityInitiativeProps[]>(`sustainability/initiatives`);

export const getCollaboratorIntroduction = async () => apiGETFetch<SustainabilityCollaboratorIntroductionProps>(`sustainability/collaborator/introduction`);

export const getCollaborators = async () => apiGETFetch<SustainabilityCollaboratorProps[]>(`sustainability/collaborators`);

export const getPartners = async () => apiGETFetch<SustainabilityPartnerProps[]>(`sustainability/partners`);