import "./globals.css";
import Script from "next/script";
import localFont from "next/font/local";

import Header from "@/components/common/header";
import Footer from "@/components/common/footer";

import type { Viewport } from "next";

export const viewport: Viewport = {
  themeColor: "#B22942",
};

const corporateSLight = localFont({
  src: "../fonts/CorporateS-Light.otf",
  variable: "--font-corporate-s-light",
  weight: "300",
  style: "normal",
  display: "swap",
});

const corporateSRegular = localFont({
  src: "../fonts/CorporateS-Regular.otf",
  variable: "--font-corporate-s-regular",
  weight: "300",
  style: "normal",
  display: "swap",
});

const corporateSBold = localFont({
  src: "../fonts/CorporateS-Bold.otf",
  variable: "--font-corporate-s-bold",
  weight: "300",
  style: "normal",
  display: "swap",
});

const corporateSExtraBold = localFont({
  src: "../fonts/CorporateS-Extra-Bold.otf",
  variable: "--font-corporate-s-extra-bold",
  weight: "300",
  style: "normal",
  display: "swap",
});

const corporateSDemi = localFont({
  src: "../fonts/CorporateS-Demi.otf",
  variable: "--font-corporate-s-demi",
  weight: "300",
  style: "normal",
  display: "swap",
});

const corporateSMedium = localFont({
  src: "../fonts/CorporateS-Medium.otf",
  variable: "--font-corporate-s-medium",
  weight: "300",
  style: "normal",
  display: "swap",
});

const corporateSBoldItalic = localFont({
  src: "../fonts/CorporateS-Bold-Italic.otf",
  variable: "--font-corporate-s-bold-italic",
  weight: "300",
  style: "normal",
  display: "swap",
});

const corporateSDemiItalic = localFont({
  src: "../fonts/CorporateS-Demi-Italic.otf",
  variable: "--font-corporate-s-demi-italic",
  weight: "300",
  style: "normal",
  display: "swap",
});

const corporateSExtraBoldItalic = localFont({
  src: "../fonts/CorporateS-Extra-Bold-Italic.otf",
  variable: "--font-corporate-s-extra-bold-italic",
  weight: "300",
  style: "normal",
  display: "swap",
});

const corporateSLightItalic = localFont({
  src: "../fonts/CorporateS-Light-Italic.otf",
  variable: "--font-corporate-s-light-italic",
  weight: "300",
  style: "normal",
  display: "swap",
});

const corporateSMediumItalic = localFont({
  src: "../fonts/CorporateS-Medium-Italic.otf",
  variable: "--font-corporate-s-medium-italic",
  weight: "300",
  style: "normal",
  display: "swap",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${corporateSLight.variable} ${corporateSRegular.variable} ${corporateSBold.variable} ${corporateSExtraBold.variable} ${corporateSDemi.variable} ${corporateSMedium.variable} ${corporateSBoldItalic.variable} ${corporateSExtraBoldItalic.variable} ${corporateSDemiItalic.variable} ${corporateSLightItalic.variable} ${corporateSMediumItalic.variable} scroll-smooth`}>
      <head>
        <Script id="gtm-analytics">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-P7ML4RZ');
          `}
        </Script>
        <Script async src="https://www.googletagmanager.com/gtag/js?id=UA-57980626-1" />

        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'UA-57980626-1');
          `}
        </Script>
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        </body>
    </html>
  );
}
