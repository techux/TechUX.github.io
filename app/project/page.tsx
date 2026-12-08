import type { Metadata } from "next";
import ProjectList from "./ProjectList";
import { getPortfolioData } from "@/lib/portfolio";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected software development projects and case studies.",
};

export default async function AllProjectsPage() {
  const data = await getPortfolioData();
  return <ProjectList data={{ projects: data.projects, config: data.config }} />;
}
