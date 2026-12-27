import { ArrowUpRight, Download, Star } from "lucide-react";
import Link from "next/link";
import { PixelIdenticon } from "@/components/pixel-art";
import { type ProjectInfo, projects } from "@/lib/projects";

function formatNumber(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000)
    return `${(value / 1_000).toFixed(value >= 10_000 ? 1 : 0)}k`;
  return value.toString();
}

export function ProjectCard({ project }: { project: ProjectInfo }) {
  const stats = project.downloads ?? project.stars;
  return (
    <Link href={project.href} className="pixel-card project-card">
      <div className="project-card__top">
        <span className="project-card__media">
          {project.icon ? (
            <img
              src={project.icon}
              alt=""
              width={56}
              height={56}
              loading="lazy"
              className="project-card__icon"
            />
          ) : (
            <PixelIdenticon seed={project.href} size={56} />
          )}
        </span>
        <span className="project-card__kind">
          {project.kind ?? project.category}
        </span>
      </div>
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__tagline">{project.tagline}</p>
      <div className="project-card__foot">
        {stats !== undefined ? (
          <span className="project-card__stat">
            {project.downloads !== undefined ? (
              <>
                <Download size={14} /> {formatNumber(project.downloads)}
              </>
            ) : (
              <>
                <Star size={14} /> {formatNumber(project.stars ?? 0)}
              </>
            )}
          </span>
        ) : (
          <span className="project-card__stat project-card__stat--muted">
            {project.repo ?? "docs"}
          </span>
        )}
        <span className="project-card__arrow" aria-hidden="true">
          <ArrowUpRight size={14} />
        </span>
      </div>
    </Link>
  );
}

export function ProjectGrid({
  category,
  slugs,
  featured,
  limit,
  kinds,
}: {
  category?: ProjectInfo["category"];
  slugs?: string[];
  featured?: boolean;
  limit?: number;
  kinds?: string[];
}) {
  let list = projects;
  if (category) list = list.filter((p) => p.category === category);
  if (kinds) list = list.filter((p) => p.kind && kinds.includes(p.kind));
  if (slugs) {
    const order = new Map(slugs.map((slug, index) => [slug, index]));
    list = list
      .filter((p) => order.has(p.href))
      .sort((a, b) => (order.get(a.href) ?? 0) - (order.get(b.href) ?? 0));
  }
  if (featured) list = list.filter((p) => p.featured);
  if (limit) list = list.slice(0, limit);
  return (
    <div className="project-grid">
      {list.map((project) => (
        <ProjectCard key={project.href} project={project} />
      ))}
    </div>
  );
}
