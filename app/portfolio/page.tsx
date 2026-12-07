import {
  getMetaData,
  getBanner
} from '@/lib/common';

import PortfolioPage from "@/components/pages/portfolio";
import { generateMetadata as createMetadata } from '@/components/utils/generateMetadata';
import { getIntroduction, getProjects, getTeam } from '@/lib/portfolio';

const banner = await getBanner("Portfolio");

export async function generateMetadata() {
  const [meta_data] = await Promise.all([
    getMetaData("Portfolio")
  ]);

  return createMetadata({
    meta_data,
    banner,
  });
}

export default async function Page() {
  const [introduction, projects, teams] = await Promise.all([
    getIntroduction(),
    getProjects(),
    getTeam(),
  ]);

  return (
    <PortfolioPage
    banner={banner}
    introduction={introduction}
    projects={projects}
    teams={teams}
    />
  )
}