"use client";

import { useEffect } from "react";
import EnquiryFormHTML from "./enquiry-form";

type EnquiryPopupProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function EnquiryPopup({
  isOpen,
  onClose,
}: EnquiryPopupProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <div className={`fixed inset-0 z-20 flex items-center justify-center overflow-y-auto bg-black/75 px-4 py-6 transition-all duration-300 ${isOpen ? 'visible translate-x-0 translate-y-0 opacity-100' : 'invisible translate-x-full translate-y-full opacity-0' }`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-popup-title"
        className={`relative my-auto w-full max-w-[900px] bg-white shadow-2xl px-5 py-10 transition-all duration-300 ${isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
      >
        {/* Popup Header */}
        <div className="flex items-center justify-between px-6 py-5">
          <h2
            id="enquiry-popup-title"
            className="text-xl font-normal text-black uppercase mx-auto"
          >
            Enquire Now
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry form"
            className="text-3xl leading-none text-black transition hover:opacity-70 cursor-pointer"
          >
            &times;
          </button>
        </div>

        <EnquiryFormHTML
        onClose={onClose}
        bgColour="white"
        textColour="black"
        />
      </div>
    </div>
  );
}
