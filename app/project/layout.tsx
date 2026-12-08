import ProjectLayoutClient from "./ProjectLayoutClient";
import { getPortfolioData } from "@/lib/portfolio";

export default async function ProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const data = await getPortfolioData();
  return (
    <ProjectLayoutClient data={{ name: data.name }}>{children}</ProjectLayoutClient>
  );
}
