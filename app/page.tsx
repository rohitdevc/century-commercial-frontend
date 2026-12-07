import {
  getBlocks,
  getBlogs,
  getIntroduction,
  getMilestones,
  getProjects
} from '@/lib/home';

import {
  getMetaData,
  getBanner
} from '@/lib/common';

import HomePage from "@/components/pages/home";
import { generateMetadata as createMetadata } from '@/components/utils/generateMetadata';

const banner = await getBanner('Home');

export async function generateMetadata() {
  const [meta_data] = await Promise.all([
    getMetaData("Home")
  ]);

  return createMetadata({
    meta_data,
    banner,
  });
}

export default async function Page() {
  const [introduction, milestones, blocks, projects, blogs] = await Promise.all([
    getIntroduction(),
    getMilestones(),
    getBlocks(),
    getProjects(),
    getBlogs()
  ]);

  return (
    <HomePage
    banner={banner}
    introduction={introduction}
    milestones={milestones}
    blocks={blocks}
    projects={projects}
    blogs={blogs}
    />
  )
}