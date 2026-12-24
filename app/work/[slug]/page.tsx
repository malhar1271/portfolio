import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SitePage } from "../../components/site-page";
import { PROJECTS } from "../../projects";
import { PROJECT_DETAILS } from "../../project-details";
import { ProjectSwipeNavigation } from "./project-swipe-navigation";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

function getProjectImageUrl(source: string) {
  if (!source.includes("framerusercontent.com/images/")) return source;
  const url = new URL(source);
  if (!url.searchParams.has("scale-down-to")) {
    url.searchParams.set("scale-down-to", "1024");
  }
  return url.toString();
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.id === slug);

  return {
    title: project ? `${project.title} | Malhar Shirur` : "Project | Malhar Shirur",
    description: project ? PROJECT_DETAILS[slug]?.summary : "A project by Malhar Shirur.",
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={null}>
      <ProjectPageContent params={params} />
    </Suspense>
  );
}

async function ProjectPageContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.id === slug);
  const detail = PROJECT_DETAILS[slug];

  if (!project || !detail) notFound();

  const mediaItems = [
    ...(detail.gallery ?? [project.image]).map((source) => ({ type: "image" as const, source })),
    ...(detail.video ? [{ type: "video" as const, ...detail.video }] : []),
  ];
  const projectIndex = PROJECTS.findIndex((item) => item.id === project.id);
  const previousProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
  const splitAt = Math.ceil(mediaItems.length / 2);
  const mediaColumns = mediaItems.length === 1
    ? [mediaItems]
    : [mediaItems.slice(0, splitAt), mediaItems.slice(splitAt)];

  return (
    <SitePage className="site-page-project">
      <article className="project-layout">
        <div className="project-copy">
          <header className="project-heading">
            <h1>{project.title}</h1>
            <p className="project-summary">{detail.summary}</p>
          </header>
          <div className="project-description">
            {detail.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <dl className="project-facts">
            {detail.facts.map((fact) => (
              <div className="project-fact" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={`project-gallery${mediaItems.length === 1 ? " is-single" : ""}`} aria-label={`${project.title} project images and video`}>
          {mediaColumns.map((column, columnIndex) => (
            <div className="project-gallery-column" key={columnIndex}>
              {column.map((item, itemIndex) => {
                const index = mediaColumns.slice(0, columnIndex).reduce((count, items) => count + items.length, 0) + itemIndex;
                if (item.type === "video") {
                  return (
                    <figure className="project-image project-video" key={item.url}>
                      <iframe
                        src={item.url}
                        title={item.title}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                      />
                    </figure>
                  );
                }
                return (
                  <figure className="project-image" key={item.source}>
                    <img
                      src={getProjectImageUrl(item.source)}
                      alt={`${project.title} project image ${index + 1}`}
                      loading={index === 0 ? "eager" : "lazy"}
                      decoding="async"
                      fetchPriority={index === 0 ? "high" : "auto"}
                    />
                  </figure>
                );
              })}
            </div>
          ))}
        </div>
      </article>
      <ProjectSwipeNavigation
        previousHref={previousProject.href}
        previousTitle={previousProject.title}
        nextHref={nextProject.href}
        nextTitle={nextProject.title}
      />
    </SitePage>
  );
}
