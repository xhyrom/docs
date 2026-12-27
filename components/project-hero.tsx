import { ExternalLink } from "lucide-react";
import { PixelIdenticon } from "@/components/pixel-art";
import { type Platform, PlatformIcon } from "@/components/platform-icon";

interface HeroLink {
  label: string;
  href: string;
}

interface HeroFact {
  label: string;
  value: string;
}

function getPlatform(label: string, href: string): Platform | null {
  const value = `${label} ${href}`.toLowerCase();
  if (value.includes("modrinth")) return "modrinth";
  if (value.includes("curseforge")) return "curseforge";
  if (value.includes("github")) return "github";
  return null;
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
              width={72}
              height={72}
              className="project-hero__icon"
            />
          ) : (
            <PixelIdenticon seed={slug} size={72} />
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
              {links.map((link) => {
                const platform = getPlatform(link.label, link.href);
                const style = platform ?? "ghost";
                const isFirst = links[0] === link;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`pixel-btn pixel-btn--${style}${!platform && isFirst ? " pixel-btn--primary" : ""}`}
                  >
                    {platform && <PlatformIcon platform={platform} />}
                    {link.label}
                    <ExternalLink size={13} />
                  </a>
                );
              })}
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
