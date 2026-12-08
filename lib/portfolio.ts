export const PORTFOLIO_API_URL =
  "https://portfoliocms-devesh.vercel.app/api/portfolio.json";
export const PORTFOLIO_CACHE_TAG = "portfolio-data";
export const PORTFOLIO_REVALIDATE_SECONDS = 300;

export interface Certificate {
  title: string;
  issued_date?: string;
  duration?: string;
  issuer?: string;
  skills?: string[];
  link?: string;
  media?: {
    type?: string;
    source?: string;
  };
  tag?: string[];
  display?: boolean;
}

export interface PortfolioData {
  [key: string]: unknown;
  name: string;
  position: string;
  url: string;
  shortBio: string;
  profileImage: string;
  favicon?: string;
  experience: Array<{
    position: string;
    description: string[];
    startDate: string;
    endDate: string;
    company: string;
  }>;
  projects: Array<{
    title: string;
    slug: string;
    description: string;
    technologies: string[];
    display: boolean;
    type?: string;
    demoUrl?: string;
    codeUrl?: string;
    image?: string;
    details?: string;
    features?: string[];
    challenges?: string[];
    learned?: string[];
  }>;
  certificates?: {
    platforms?: string[];
    [platform: string]: Certificate[] | string[] | undefined;
  };
  socialLinks: Array<{
    name: string;
    url: string;
  }>;
  skills: {
    technologies: Array<{ name: string }>;
  };
  config: Record<string, boolean | number>;
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const response = await fetch(PORTFOLIO_API_URL, {
    next: {
      revalidate: PORTFOLIO_REVALIDATE_SECONDS,
      tags: [PORTFOLIO_CACHE_TAG],
    },
  });

  if (!response.ok) {
    throw new Error(
      `Portfolio API request failed with status ${response.status}`,
    );
  }

  const data = (await response.json()) as PortfolioData;
  if (
    !data ||
    typeof data.name !== "string" ||
    typeof data.url !== "string" ||
    !Array.isArray(data.projects)
  ) {
    throw new Error("Portfolio API returned an invalid portfolio payload");
  }

  return data;
}

export function getCertificates(data: PortfolioData): Array<Certificate & { platform: string }> {
  const certificates = data.certificates;
  if (!certificates) return [];

  const platforms: string[] = Array.isArray(certificates.platforms)
    ? certificates.platforms.filter(
        (platform): platform is string => typeof platform === "string",
      )
    : Object.keys(certificates).filter((key) => key !== "platforms");

  return platforms.flatMap((platform) => {
    const records = certificates[platform];
    if (!Array.isArray(records)) return [];

    return records
      .filter(
        (certificate): certificate is Certificate =>
          typeof certificate === "object" &&
          certificate !== null &&
          "title" in certificate &&
          certificate.display !== false,
      )
      .map((certificate) => ({ ...certificate, platform }));
  });
}
