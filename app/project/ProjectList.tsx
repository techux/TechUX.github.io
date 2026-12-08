"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AOS from "aos";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { PortfolioData } from "@/lib/portfolio";

export default function ProjectList({
  data,
}: {
  data: Pick<PortfolioData, "projects" | "config">;
}) {
  const projects = data.projects.filter((project) => project.display);
  const configuredLoadSize = data.config?.numOfProjectsPerLoad;
  const projectsPerLoad = Math.max(
    1,
    typeof configuredLoadSize === "number" ? configuredLoadSize : 6,
  );
  const [visibleCount, setVisibleCount] = useState(
    Math.min(projectsPerLoad, projects.length),
  );
  const visibleProjects = projects.slice(0, visibleCount);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      mirror: true,
    });
  }, []);

  return (
    <section className="min-h-screen bg-muted/10 py-20">
      <div className="container mx-auto px-4">
        <h1 className="mb-12 text-center text-3xl font-bold sm:mb-16 sm:text-4xl">
          All <span className="text-primary">Projects</span>
        </h1>

        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map(
            (project, index) =>
              project.display &&
              project.slug && (
                <div key={project.slug}>
                  <Card
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                    className="group relative flex flex-col overflow-hidden border border-primary/10 transition-all duration-300 hover:border-primary/30 hover:shadow-lg"
                  >
                    <Link href={`/project/${project.slug}`}>
                      <div className="relative h-48 cursor-pointer overflow-hidden sm:h-56">
                        <Image
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      </div>
                    </Link>

                    {project.type && (
                      <Badge
                        variant="secondary"
                        className="absolute right-3 top-3 bg-gray-700 text-xs text-white"
                      >
                        {project.type}
                      </Badge>
                    )}

                    <CardHeader className="pt-4">
                      <CardTitle className="text-lg sm:text-xl">
                        {project.title}
                      </CardTitle>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {project.technologies.map((technology, index) => (
                          <Badge
                            key={`${technology}-${index}`}
                            variant="secondary"
                            className="text-xs transition hover:scale-105"
                          >
                            {technology}
                          </Badge>
                        ))}
                      </div>
                    </CardHeader>

                    <CardContent className="flex-grow">
                      <p className="text-sm text-muted-foreground sm:text-base">
                        {project.description}
                      </p>
                    </CardContent>

                    <CardFooter className="mt-auto flex flex-col gap-3 sm:flex-row sm:gap-4">
                      <Button asChild size="sm" className="w-full sm:w-auto">
                        <Link href={`/project/${project.slug}`}>
                          View Details
                        </Link>
                      </Button>

                      {project.demoUrl && (
                        <Button
                          asChild
                          size="sm"
                          variant="outline"
                          className="w-full sm:w-auto"
                        >
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Live Demo
                          </a>
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                </div>
              ),
          )}
        </div>

        {visibleCount < projects.length && (
          <div className="mt-14 flex justify-center">
            <Button
              size="lg"
              variant="outline"
              onClick={() =>
                setVisibleCount((count) =>
                  Math.min(count + projectsPerLoad, projects.length),
                )
              }
              data-aos="fade-up"
            >
              Load More Projects
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
