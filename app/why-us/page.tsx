import {
  getMetaData,
  getBanner
} from '@/lib/common';

import WhyUsPage from "@/components/pages/why-us";
import { generateMetadata as createMetadata } from '@/components/utils/generateMetadata';
import { getHighlights, getSections } from '@/lib/why-us';

export async function generateMetadata() {
  const [meta_data, banner] = await Promise.all([
    getMetaData("Why Us"),
    getBanner("Why Us")
  ]);

  return createMetadata({
    meta_data,
    banner,
  });
}

export default async function Page() {
  const [highlights, sections] = await Promise.all([
    getHighlights(),
    getSections()
  ]);

  return (
    <WhyUsPage
    highlights={highlights}
    sections={sections}
    />
  )
}