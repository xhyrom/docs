import { ExternalLink } from "lucide-react";
import { PixelIdenticon } from "@/components/pixel-art";

interface HeroLink {
  label: string;
  href: string;
}

interface HeroFact {
  label: string;
  value: string;
}

export function ProjectHero({
  slug,
  icon,
  tagline,
  links = [],
  tags = [],
  facts = [],
}: {
  slug: string;
  icon?: string;
  tagline: string;
  links?: HeroLink[];
  tags?: string[];
  facts?: HeroFact[];
}) {
  return (
    <div className="project-hero pixel-card">
      <div className="project-hero__main">
        <div className="project-hero__media">
          {icon ? (
            <img
              src={icon}
              alt=""
              width={96}
              height={96}
              className="project-hero__icon"
            />
          ) : (
            <PixelIdenticon seed={slug} size={96} />
          )}
        </div>
        <div className="project-hero__copy">
          <p className="project-hero__tagline">{tagline}</p>
          {tags.length > 0 && (
            <div className="pixel-tags">
              {tags.map((tag) => (
                <span key={tag} className="pixel-tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
          {links.length > 0 && (
            <div className="pixel-buttons">
              {links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`pixel-btn ${index === 0 ? "pixel-btn--primary" : "pixel-btn--ghost"}`}
                >
                  {link.label}
                  <ExternalLink size={15} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
      {facts.length > 0 && (
        <dl className="project-hero__facts">
          {facts.map((fact) => (
            <div key={fact.label} className="project-hero__fact">
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
