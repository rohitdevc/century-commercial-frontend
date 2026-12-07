import BlogPage from "@/components/pages/blog_detail";
import { generateMetadata as createMetadata } from '@/components/utils/generateMetadata';
import { getBlog, getBlogs } from '@/lib/blog';
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{
    "blog-url-slug": string
  }>
}

export async function generateStaticParams() {
    const blogs = await getBlogs();

    return (blogs ?? []).filter((blog) => !blog.blog_article_url?.trim()).map((blog) => ({
        "blog-url-slug": blog.blog_url_slug,
    }));
}

export async function generateMetadata({ params }: PageProps) {
  const { "blog-url-slug": blog_url_slug } = await params;
  
  const [meta_data] = await Promise.all([
    getBlog(blog_url_slug),
  ]);

  if(!meta_data) {
    notFound();
  }

  const banner = meta_data;

  return createMetadata({
    meta_data,
    banner,
  });
}

export default async function Page({ params }: PageProps) {
  const { "blog-url-slug": blog_url_slug } = await params;

  const [
    blog
  ] = await Promise.all([
    getBlog(blog_url_slug)
  ])

  if(!blog) {
    notFound();
  }

  return (
    <BlogPage
    blog={blog}
    />
  )
}