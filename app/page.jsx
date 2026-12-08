import PortfolioClient from "@/components/PortfolioClient.jsx";
import { getPortfolioData } from "@/lib/portfolio";

export const revalidate = 300;

export default async function PortfolioPage() {
  const data = await getPortfolioData();
  const { certificates: _certificates, ...portfolioData } = data;

  return <PortfolioClient data={portfolioData} />;
}
