import { HomeIntroProps } from '@/types/api';
import parser from 'html-react-parser'
import Image from 'next/image';
import nl2br from 'nl2br'

type DefaultIntroProps = {
    introduction_caption: string;
    introduction_description: string;
    introduction_image_url?: string;
}

type IntroProps = {
    introduction: DefaultIntroProps
}

export default function Introduction({introduction}: IntroProps) {
    if (!introduction) return null;
    
    return (
        <section className="w-full bg-white px-5 py-16 sm:px-8 lg:px-16 xl:px-20 lg:py-20">
            <div className="mx-auto max-w-[1400px] flex flex-col gap-5">
                {
                    introduction.introduction_image_url && (
                    <Image src={introduction.introduction_image_url} alt={introduction.introduction_caption} width={1920} height={200} className='w-full mb-10' />
                )
                }
                <h1 className="font-corporate-s-bold text-3xl leading-tight text-black sm:text-4xl lg:text-[40px]">
                    {introduction.introduction_caption}
                </h1>

                <p className="font-corporate-s-regular text-base leading-7 text-[#555555] sm:text-lg lg:text-2xl sm:leading-10">{parser(nl2br(introduction.introduction_description))}</p>
            </div>
        </section>
    )
}