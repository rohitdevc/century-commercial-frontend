"use server";

import { apiGETFetch, apiPOSTFetch } from "./api";
import { getAuthToken } from './auth';
import {
    MetaData,
    Banner
} from "@/types/api";
import { EnquiryFormProps } from "@/types/forms";

export const buildHeaders = async () => {
    const { access_token } = await getAuthToken();
    
    return {
        Authorization: `Bearer ${access_token}`
    };
}

export const getMetaData = async (page_name: string) => apiGETFetch<MetaData>(`meta-data/${page_name}`);

export const getBanner = async (page_name: string) => apiGETFetch<Banner>(`banner/${page_name}`);

export const submitEnquiryForm = async (formData: EnquiryFormProps) => apiPOSTFetch<EnquiryFormProps>(`enquiry-form-submit`, {
    headers: await buildHeaders(),
    body: JSON.stringify(formData)
})