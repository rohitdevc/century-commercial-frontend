"use client"

import { useState, useEffect, useRef } from "react";

import { EnquiryFormErrors, EnquiryForm } from "@/types/forms";

import { isEmail, isEmpty } from 'validator';

import Loader from "@/components/utils/loader";

type EnquiryFormHTMLProps = {
    onClose?: () => void;
    bgColour: string;
    textColour: string;
};

export default function EnquiryFormHTML({ onClose, bgColour, textColour }: EnquiryFormHTMLProps) {
    const basePath = process.env.NEXT_PUBLIC_PATH!.replace(/\/$/, "");

    const [showLoader, updateLoader] = useState(false);

    const [ip, setIp] = useState("");
    const [errors, setErrors] = useState<EnquiryFormErrors>({});

    const inputClass = "w-full border-b border-[#a2203b] bg-white px-1 py-3 text-base outline-none transition resize-none";

    const [enquiryForm, setEnquiryForm] = useState<EnquiryForm>({
        enquiry_name: '',
        enquiry_email_address: '',
        enquiry_phone_number: '',
        enquiry_message: '',
        ip_address: ip,
        referral_url: ''
    });

    useEffect(() => {
        async function getIp() {
            const res = await fetch(basePath + "/api/ip");
            const data = await res.json();
            setIp(data.ip);
        }
    
        getIp();
    }, []);

    const handleEnquiryFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        setEnquiryForm(prev => ({ ...prev, [name]: value}));
        
        setErrors(prev => ({ ...prev, [name]: undefined}));
    }

    const enquiryNameRef = useRef<HTMLInputElement>(null);
    const enquiryEmailAddressRef = useRef<HTMLInputElement>(null);
    const enquiryCountryCodeRef = useRef<HTMLSelectElement>(null);
    const enquiryPhoneNumberRef = useRef<HTMLInputElement>(null);
    const enquiryMessageRef = useRef<HTMLTextAreaElement>(null);

    const refMap: Record<string, React.RefObject<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null>> = {
        enquiry_name: enquiryNameRef,
        enquiry_email_address: enquiryEmailAddressRef,
        enquiry_country_code: enquiryCountryCodeRef,
        enquiry_phone_number: enquiryPhoneNumberRef,
        enquiry_message: enquiryMessageRef
    }

    const enquiryFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if(isEmpty(enquiryForm.enquiry_name)) {
            setErrors({enquiry_name: 'Please enter your name'});
            enquiryNameRef.current?.focus();
            return;
        }

        if(isEmpty(enquiryForm.enquiry_phone_number)) {
            setErrors({enquiry_phone_number: 'Please enter your phone number'});
            enquiryPhoneNumberRef.current?.focus();
            return;
        }

        if(isEmpty(enquiryForm.enquiry_email_address)) {
            setErrors({enquiry_email_address: 'Please enter your email address'});
            enquiryEmailAddressRef.current?.focus();
            return;
        } else if(!isEmail(enquiryForm.enquiry_email_address)) {
            setErrors({enquiry_email_address: 'Please enter a valid email address'});
            enquiryEmailAddressRef.current?.focus();
            return;
        }

        updateLoader(true);

        await new Promise((resolve) => requestAnimationFrame(resolve));

        try {
          const payload = {
            ...enquiryForm,
            enquiry_phone_number: enquiryForm.enquiry_phone_number.startsWith("+")
            ? enquiryForm.enquiry_phone_number
            : `+91${enquiryForm.enquiry_phone_number}`,
            ip_address: ip,
            referral_url: window.location.href
          };

          const response = await fetch(basePath + "/api/enquiry-form", {
            method: "POST",
            body: JSON.stringify(payload),
            headers: {
              "Content-Type": "application/json"
            }
          })

          if (!response.ok) {
            const err = await response.json();

            if(err.error) {
              let error_response = JSON.parse(err.error);

              if(typeof error_response === "object" && error_response !== null && !Array.isArray(error_response)) {
                error_response = Object.values(error_response);

                const [path, msg] = Object.entries(error_response[0])[0];

                const error_message = msg;
                const error_path = path;

                if(refMap[error_path]?.current) {
                  
                  refMap[error_path]?.current.focus();
                }
                setErrors({[error_path]: error_message});
              }

              return false;
            }
          }

          const data = await response.json();

          if(data.success) {
            setEnquiryForm({
                enquiry_name: '',
                enquiry_email_address: '',
                enquiry_phone_number: '',
                enquiry_message: '',
                ip_address: '',
                referral_url: window.location.href
            })

            if(data.result && data.result.display_message) {
                alert(data.result.display_message);
            }

            if(onClose) {
                onClose();
            }

            if(!data.result) return false;
          }
        } catch(error) {
          console.error(error);
        } finally {
          updateLoader(false);
        }
    }

    return (
        <>
        <form className="space-y-4" autoComplete="off" onSubmit={enquiryFormSubmit}>
            <div className="relative w-full">
                <input type="text" name="enquiry_name" placeholder="Name*" onChange={handleEnquiryFormChange} value={enquiryForm.enquiry_name} ref={enquiryNameRef} className={inputClass} style={{backgroundColor: bgColour, color: textColour}}  />
                <div className="text-red h-1">
                    <span className={`text-xs transition-all duration-200 ${errors.enquiry_name ? "opacity-100" : "opacity-0"}`}>{errors.enquiry_name}</span>
                </div>
            </div>
            
            <div className="relative w-full">
                <input type="tel" name="enquiry_phone_number" placeholder="Phone*" inputMode="numeric" onChange={handleEnquiryFormChange} value={enquiryForm.enquiry_phone_number} ref={enquiryPhoneNumberRef} className={inputClass} style={{backgroundColor: bgColour, color: textColour}} />
                <span className="w-full absolute left-0 top-8 h-[0.5px]"></span>
                <div className="text-red h-1">
                    <span className={`text-xs transition-all duration-200 ${errors.enquiry_phone_number ? "opacity-100" : "opacity-0"}`}>{errors.enquiry_phone_number}</span>
                </div>
            </div>
            
            <div className="relative w-full">
                <input type="email" name="enquiry_email_address" placeholder="Email*" onChange={handleEnquiryFormChange} value={enquiryForm.enquiry_email_address} ref={enquiryEmailAddressRef} className={inputClass} style={{backgroundColor: bgColour, color: textColour}} />
                <span className="w-full absolute left-0 top-8 h-[0.5px]"></span>
                <div className="text-red h-1">
                    <span className={`text-xs transition-all duration-200 ${errors.enquiry_email_address ? "opacity-100" : "opacity-0"}`}>{errors.enquiry_email_address}</span>
                </div>
            </div>
            <div className="relative w-full">
                <textarea name="enquiry_message" placeholder="Message" className={inputClass} onChange={handleEnquiryFormChange} value={enquiryForm.enquiry_message} ref={enquiryMessageRef} style={{backgroundColor: bgColour, color: textColour}}></textarea>
            </div>
            <div className="flex gap-5 w-full">
                <button type="submit" className={`bg-[#B22942] px-7 py-2 text-sm uppercase tracking-wider text-white transition hover:bg-[#8f1f35] cursor-pointer font-corporate-s-light`}>Submit</button>
                <div className="md:hidden">
                    <a href="tel:+918044334435" className="flex w-full items-center justify-center border border-[#B22942] px-6 py-3 text-sm uppercase tracking-wider text-[#B22942] transition hover:bg-[#B22942] hover:text-white">
                        Call Now
                    </a>
                </div>
            </div>
        </form>
        <Loader showLoader={showLoader} />
        </>
    )
}