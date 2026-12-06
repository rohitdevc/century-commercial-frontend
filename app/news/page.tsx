import {
  getMetaData,
  getBanner
} from '@/lib/common';

import BlogListingPage from "@/components/pages/blog";
import { generateMetadata as createMetadata } from '@/components/utils/generateMetadata';
import { getBlogs } from '@/lib/blog';

export async function generateMetadata() {
  const [meta_data, banner] = await Promise.all([
    getMetaData("Insights"),
    getBanner("Insights")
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
    blogs={blogs}
    />
  )
}