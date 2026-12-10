import ProjectPage from "@/components/pages/project_detail";
import { generateMetadata as createMetadata } from '@/components/utils/generateMetadata';
import { getProject, getProjects } from '@/lib/portfolio';
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{
    "project-url-slug": string
  }>
}

export async function generateStaticParams() {
    const projects = await getProjects();

    return (projects ?? []).map((project) => ({
        "project-url-slug": project.project_url_slug,
    }));
}

export async function generateMetadata({ params }: PageProps) {
  const { "project-url-slug": project_url_slug } = await params;
  
  const [meta_data] = await Promise.all([
    getProject(project_url_slug),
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
  const { "project-url-slug": project_url_slug } = await params;

  const [
    project,
    projects
  ] = await Promise.all([
    getProject(project_url_slug),
    getProjects(),
  ])

  if(!project) {
    notFound();
  }

  return (
    <ProjectPage
    project={project}
    projects={projects}
    />
  )
}