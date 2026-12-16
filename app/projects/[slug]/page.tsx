import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFrame } from "../../components/SiteFrame";
import { formatNumber } from "../../components/formatNumber";
import { projects } from "../../content/projects";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

function getProjectPair(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) notFound();

  return {
    project: projects[index],
    nextProject: projects[(index + 1) % projects.length],
  };
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { name, brief, image } = getProjectPair(slug).project;

  return {
    title: `${name} — AUREL Studio`,
    description: brief,
    openGraph: {
      images: [{ url: image.src, alt: image.alt }],
      locale: "ru_RU",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const { project, nextProject } = getProjectPair(slug);

  return (
    <SiteFrame>
      <section className="hero">
        <div className="hero-scene">
          <img className="active" {...project.image} />
        </div>
        <div className="hero-copy">
          <div className="section-label">
            {project.category} / {project.year}
          </div>
          <h1>{project.name}</h1>
        </div>
        <div className="hero-bar">
          <a href="/#projects">← Все проекты</a>
          <a href="#study">О проекте ↓</a>
        </div>
      </section>
      <section className="section-pad" id="study">
        <div className="section-label">
          Концепция {formatNumber(project.number)}
        </div>
        <div className="split">
          <p>{project.brief}</p>
          <p>{project.detail}</p>
        </div>
        <img
          data-reveal
          className="w-full mt-16"
          loading="lazy"
          {...project.image}
        />
        <a className="mt-16 flex-wrap" href={nextProject.href}>
          Следующий проект <span>{nextProject.name} ↗</span>
        </a>
      </section>
    </SiteFrame>
  );
}
