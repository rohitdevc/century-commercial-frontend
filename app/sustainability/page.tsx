import {
  getMetaData,
  getBanner
} from '@/lib/common';

import SustainabilityPage from "@/components/pages/sustainability";
import { generateMetadata as createMetadata } from '@/components/utils/generateMetadata';
import { getCollaboratorIntroduction, getCollaborators, getInitiatives, getIntroduction, getPartners } from '@/lib/sustainability';

const banner = await getBanner("Sustainability");

export async function generateMetadata() {
  const [meta_data] = await Promise.all([
    getMetaData("Sustainability")
  ]);

  return createMetadata({
    meta_data,
    banner,
  });
}

export default async function Page() {
  const [introduction, initiatives, collaborator_introduction, collaborators, partners] = await Promise.all([
    getIntroduction(),
    getInitiatives(),
    getCollaboratorIntroduction(),
    getCollaborators(),
    getPartners()
  ]);

  return (
    <SustainabilityPage
    banner={banner}
    introduction={introduction}
    initiatives={initiatives}
    collaborator_introduction={collaborator_introduction}
    collaborators={collaborators}
    partners={partners}
    />
  )
}