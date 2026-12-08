import type { Metadata } from "next";
import {
  Award,
  CalendarDays,
  Clock3,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { getCertificates, getPortfolioData } from "@/lib/portfolio";
import ProjectLayoutClient from "@/app/project/ProjectLayoutClient";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPortfolioData();
  const title = `${data.name}'s Certificates`;
  const description = `Professional certificates and courses completed by ${data.name}.`;
  const url = `${data.url}/certificate`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: [{ url: data.profileImage, alt: `${data.name} certificates` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [data.profileImage],
    },
  };
}

function jsonLd(value: object) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export default async function CertificatePage() {
  const data = await getPortfolioData();
  const certificates = getCertificates(data);
  const certificateList = certificates.map((certificate, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "EducationalOccupationalCredential",
      name: certificate.title,
      credentialCategory: "Certificate",
      recognizedBy: certificate.issuer
        ? { "@type": "Organization", name: certificate.issuer }
        : undefined,
      url: certificate.link,
      dateCreated: certificate.issued_date,
    },
  }));

  return (
    <ProjectLayoutClient
      data={{ name: data.name }}
      activeSection="certificates"
    >
      <div className="min-h-screen bg-muted/10 px-4 py-24 text-foreground sm:py-28">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
            <Award className="h-4 w-4" aria-hidden="true" />
            Professional learning
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Certificates &amp; <span className="text-primary">Courses</span>
          </h1>
          <p className="mt-4 text-muted-foreground">
            A collection of courses and credentials earned by {data.name}.
          </p>
        </header>

        {certificates.length > 0 ? (
          <section
            aria-label="Certificates"
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {certificates.map((certificate, index) => (
              <article
                key={`${certificate.platform}-${certificate.title}-${index}`}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-primary/10 bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
              >
                {certificate.media?.type === "image" &&
                  certificate.media.source && (
                    <a
                      href={certificate.link || certificate.media.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View certificate: ${certificate.title}`}
                      className="block overflow-hidden border-b border-border bg-muted/30"
                    >
                      <img
                        src={certificate.media.source}
                        alt={`${certificate.title} certificate`}
                        className="h-48 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                        loading={index < 3 ? "eager" : "lazy"}
                      />
                    </a>
                  )}

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold capitalize text-primary">
                      {certificate.platform.replaceAll("-", " ")}
                    </span>
                    <Award
                      className="h-5 w-5 shrink-0 text-primary/70"
                      aria-hidden="true"
                    />
                  </div>

                  <h2 className="text-lg font-semibold leading-snug">
                    {certificate.title}
                  </h2>
                  {certificate.issuer && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {certificate.issuer}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                    {certificate.issued_date && (
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        {certificate.issued_date}
                      </span>
                    )}
                    {certificate.duration && (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                        {certificate.duration}
                      </span>
                    )}
                  </div>

                  {certificate.skills && certificate.skills.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {certificate.skills.slice(0, 5).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  {certificate.link && (
                    <a
                      href={certificate.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-primary hover:underline"
                    >
                      Verify certificate
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </section>
        ) : (
          <div className="rounded-xl border border-dashed border-primary/20 bg-card px-6 py-16 text-center">
            <Sparkles
              className="mx-auto h-8 w-8 text-primary"
              aria-hidden="true"
            />
            <p className="mt-4 text-muted-foreground">
              Certificates will appear here as they are added.
            </p>
          </div>
        )}

        <p className="mt-8 text-center text-sm text-muted-foreground">
          {certificates.length} certificate
          {certificates.length === 1 ? "" : "s"}
        </p>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `${data.name}'s Certificates`,
            description: `Professional certificates and courses completed by ${data.name}.`,
            url: `${data.url}/certificate`,
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: certificateList.length,
              itemListElement: certificateList,
            },
          }),
        }}
      />
      </div>
    </ProjectLayoutClient>
  );
}