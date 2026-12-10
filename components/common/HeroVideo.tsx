import { Banner } from "@/types/api";
import Image from "next/image";

type HeroVideoProps = {
    banner: Banner;
};

export default function HeroVideo({ banner }: HeroVideoProps) {
    if (!banner.banner_video_url && !banner.banner_image_url) {
        return null;
    }

    return (
        <section className="w-full overflow-hidden">
        {banner.banner_video_url ? (
            <div>
            <video className={`${banner.banner_mobile_video_url ? 'hidden' : ''} md:block h-screen min-h-[250px] w-full object-cover sm:min-h-[400px] lg:min-h-0`}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                controlsList="nodownload"
                poster={banner.banner_image_url}
                aria-label="Century Downtown commercial property banner">
                    <source src={banner.banner_video_url} type="video/mp4" />
            </video>
            {
                banner.banner_mobile_video_url && (
                <video className="md:hidden h-screen min-h-[250px] w-full object-cover sm:min-h-[400px] lg:min-h-0"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    controlsList="nodownload"
                    poster={banner.banner_image_url}
                    aria-label="Century Downtown commercial property banner">
                        <source src={banner.banner_mobile_video_url} type="video/mp4" />
                </video>
            )
            }
            </div>
        ) : banner.banner_image_url ? (
            <Image src={banner.banner_image_url} alt="Century Real Estate" width={1920} height={1080} sizes="100vw" className="block h-screen w-full object-cover" loading="eager" />
        ) : null}
        </section>
    );
}
