import Link from "next/link";
import { PixelLogo } from "@/components/pixel-art";
import { ProjectCard, ProjectGrid } from "@/components/project-card";
import {
  categories,
  featuredProjects,
  projectsByCategory,
  totalDownloads,
  totalFollowers,
} from "@/lib/projects";
import { repos } from "@/lib/repos.generated";

const totalStars = repos.reduce((sum, repo) => sum + repo.stars, 0);
const modrinthCount = 14;

function formatCompact(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(0)}k`;
  return value.toString();
}

const workshopSlugs = [
  "/tools/zed-discord-presence",
  "/tools/transiq",
  "/web/shortener",
  "/libraries/blom",
];

export default function HomePage() {
  return (
    <div className="home">
      <header className="home-header">
        <div className="home-header__inner">
          <Link href="/" className="pixel-brand">
            <PixelLogo size={30} />
            <span className="pixel-brand__text">xhyrom</span>
            <span className="pixel-brand__tag">docs</span>
          </Link>
          <nav className="home-nav" aria-label="Main navigation">
            <Link href="/overview">Overview</Link>
            <Link href="/minecraft">Minecraft</Link>
            <Link href="/tools">Tools</Link>
            <Link href="/web">Web &amp; bots</Link>
            <Link href="/libraries">Libraries</Link>
            <a
              href="https://github.com/xhyrom"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <Link href="/overview" className="home-nav__cta">
              Read the docs -&gt;
            </Link>
          </nav>
        </div>
      </header>

      <main className="home-main">
        <section className="home-hero">
          <div className="home-wrap">
            <div className="home-hero__grid">
              <div>
                <p className="pixel-eyebrow">
                  Jozef Steinhübl · open source &amp; side quests
                </p>
                <h1 className="home-hero__title">
                  <span>Hi, I&apos;m xhyrom.</span>I build mods, tools
                  <span>&amp; tiny internet things.</span>
                </h1>
                <p className="home-hero__lead">
                  This is where I write about the things I build — Minecraft
                  mods and plugins, developer tools, bots, websites and whatever
                  else I&apos;m tinkering with.
                </p>
                <div className="home-hero__actions">
                  <Link
                    href="/overview"
                    className="pixel-btn pixel-btn--primary"
                  >
                    Explore the docs -&gt;
                  </Link>
                  <a
                    href="https://github.com/xhyrom"
                    className="pixel-btn pixel-btn--ghost"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://modrinth.com/user/xhyrom"
                    className="pixel-btn pixel-btn--ghost"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Modrinth
                  </a>
                </div>
                <div className="home-stats">
                  <div className="home-stat">
                    <span className="home-stat__value">
                      {formatCompact(totalDownloads)}+
                    </span>
                    <span className="home-stat__label">Mod downloads</span>
                  </div>
                  <div className="home-stat">
                    <span className="home-stat__value">{modrinthCount}</span>
                    <span className="home-stat__label">Modrinth projects</span>
                  </div>
                  <div className="home-stat">
                    <span className="home-stat__value">{repos.length}</span>
                    <span className="home-stat__label">GitHub repos</span>
                  </div>
                  <div className="home-stat">
                    <span className="home-stat__value">{totalStars}</span>
                    <span className="home-stat__label">GitHub stars</span>
                  </div>
                </div>
              </div>

              <div className="home-hero__art">
                <div className="home-hero__frame">
                  <img
                    src="/images/art/hero.svg"
                    alt="Pixel art coding desk with a CRT monitor, grass block, pickaxe and coffee"
                    width={960}
                    height={720}
                  />
                </div>
                <div className="home-hero__badge">
                  <strong>{totalFollowers}+</strong> project followers
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="home-section home-section--cream">
          <div className="home-wrap">
            <div className="home-section__head">
              <div>
                <p className="pixel-eyebrow">Browse by topic</p>
                <h2 className="home-section__title">
                  Everything I&apos;ve built, in one place.
                </h2>
                <p className="home-section__desc">
                  Pick a shelf: Minecraft mods and plugins, handy developer
                  tools, websites and bots, or the libraries and experiments
                  that keep coding fun.
                </p>
              </div>
              <Link href="/overview" className="home-link-more">
                Full overview -&gt;
              </Link>
            </div>
            <div className="home-categories">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={category.href}
                  className="home-category"
                >
                  <img
                    src={category.art}
                    alt=""
                    width={78}
                    height={78}
                    className="home-category__art"
                  />
                  <h3 className="home-category__title">{category.title}</h3>
                  <p className="home-category__desc">{category.tagline}</p>
                  <span className="home-category__meta">
                    <span>
                      {projectsByCategory(category.id).length}{" "}
                      {projectsByCategory(category.id).length === 1
                        ? "project"
                        : "projects"}
                    </span>
                    <span aria-hidden="true">-&gt;</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="home-section">
          <div className="home-wrap">
            <div className="home-section__head">
              <div>
                <p className="pixel-eyebrow">Featured on Modrinth</p>
                <h2 className="home-section__title">
                  Popular mods &amp; modpacks.
                </h2>
                <p className="home-section__desc">
                  The projects people download the most: display links, LAN
                  worlds on old versions, command autocomplete and seasonal
                  farming.
                </p>
              </div>
              <Link href="/minecraft" className="home-link-more">
                All Minecraft docs -&gt;
              </Link>
            </div>
            <div className="project-grid">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.href} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section className="home-section home-section--cream">
          <div className="home-wrap">
            <div className="home-section__head">
              <div>
                <p className="pixel-eyebrow">More from the workshop</p>
                <h2 className="home-section__title">
                  Tools, sites &amp; experiments.
                </h2>
                <p className="home-section__desc">
                  Things that scratch my own itch: a Discord presence extension
                  for Zed, public transit data mirroring, a tiny link shortener
                  and a programming language called Blom.
                </p>
              </div>
              <Link href="/project-index" className="home-link-more">
                All repositories -&gt;
              </Link>
            </div>
            <ProjectGrid slugs={workshopSlugs} />
          </div>
        </section>

        <section className="home-section">
          <div className="home-wrap">
            <div className="home-about">
              <div className="home-about__text">
                <p className="pixel-eyebrow">About</p>
                <div className="home-about__avatar">
                  <img
                    src="/images/art/avatar-xhyrom.svg"
                    alt="Pixel art avatar of xhyrom waving"
                    width={52}
                    height={52}
                  />
                  <div>
                    <strong>xhyrom</strong>
                    <span>Jozef Steinhübl · pixel person</span>
                  </div>
                </div>
                <h2
                  className="home-section__title"
                  style={{ marginBottom: 18 }}
                >
                  A computer enthusiast who likes making things.
                </h2>
                <p>
                  I&apos;m Jozef Steinhübl — known around the internet as{" "}
                  <strong>xhyrom</strong>. I&apos;m an open-source developer and
                  student from Slovakia who mainly works on the backend,
                  experiments with languages and frameworks, and occasionally
                  ships a Minecraft mod or two.
                </p>
                <p>
                  I mostly write TypeScript, Java, Python, Go and Rust, and I
                  enjoy small self-hosted tools, Discord bots, public data and
                  anything with a bit of pixel art charm. When I&apos;m not
                  building, I hang out in{" "}
                  <a href="https://s.xhyrom.dev/discord">Hyro&apos;s Coffee</a>.
                </p>
                <p>
                  Found a bug or want to say hi? Open an issue on GitHub or mail
                  me at{" "}
                  <a href="mailto:contact@xhyrom.dev">contact@xhyrom.dev</a>.
                </p>
                <div className="home-hero__actions" style={{ marginTop: 22 }}>
                  <a
                    href="https://github.com/xhyrom"
                    className="pixel-btn pixel-btn--primary"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://ko-fi.com/xhyrom"
                    className="pixel-btn pixel-btn--ghost"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ko-fi
                  </a>
                </div>
              </div>
              <div>
                <p className="pixel-eyebrow">Find me around</p>
                <div className="home-links">
                  <a
                    className="home-link"
                    href="https://github.com/xhyrom"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub <span>@xhyrom</span>
                  </a>
                  <a
                    className="home-link"
                    href="https://github.com/xhyrom-utils"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub utils <span>@xhyrom-utils</span>
                  </a>
                  <a
                    className="home-link"
                    href="https://modrinth.com/user/xhyrom"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Modrinth <span>mods, modpacks &amp; packs</span>
                  </a>
                  <a
                    className="home-link"
                    href="https://www.curseforge.com/members/xhyrom/projects"
                    target="_blank"
                    rel="noreferrer"
                  >
                    CurseForge <span>same mods, other launcher</span>
                  </a>
                  <a
                    className="home-link"
                    href="https://links.xhyrom.dev"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Links <span>links.xhyrom.dev</span>
                  </a>
                  <a
                    className="home-link"
                    href="https://s.xhyrom.dev/discord"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Discord <span>Hyro&apos;s Coffee</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <div className="home-wrap home-footer__row">
          <span>
            © {new Date().getFullYear()} Jozef Steinhübl · built with Fumadocs
            17
          </span>
          <div className="home-footer__links">
            <Link href="/overview">Docs</Link>
            <Link href="/minecraft">Minecraft</Link>
            <Link href="/tools">Tools</Link>
            <Link href="/web">Web &amp; bots</Link>
            <a
              href="https://github.com/xhyrom/docs"
              target="_blank"
              rel="noreferrer"
            >
              Source
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
