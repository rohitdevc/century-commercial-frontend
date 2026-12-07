import {
  getMetaData,
  getBanner
} from '@/lib/common';

import BlogListingPage from "@/components/pages/blog";
import { generateMetadata as createMetadata } from '@/components/utils/generateMetadata';
import { getBlogs } from '@/lib/blog';

const banner = await getBanner("Insights");

export async function generateMetadata() {
  const [meta_data] = await Promise.all([
    getMetaData("Insights")
  ]);

  return createMetadata({
    meta_data,
    banner,
  });
}

export default async function Page() {
  const [blogs] = await Promise.all([
    getBlogs()
  ]);

  return (
    <BlogListingPage
    banner={banner}
    blogs={blogs}
    />
  )
}