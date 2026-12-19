import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useI18n, tx } from "@/lib/i18n";
import { projectsData, ProjectDetail } from "@/data/projectsData";
import {
  Code2,
  ArrowRight,
  Sparkles,
  Server,
  Layout,
  ExternalLink,
  Box,
  Layers,
  ArrowUpRight,
} from "lucide-react";
import { ContactSection } from "@/components/ContactSection";
import { buildSeo, ogImagePath, type Locale } from "@/lib/seo";

const WEB_SEO = {
  es: {
    title: "Desarrollo Web, IA & n8n · Luis Andrés (LANDRES)",
    description:
      "Desarrollo web full-stack (WordPress, Elementor, Bricks, Next.js, React, Astro, PHP, Node.js), automatización con IA y n8n, y servidores VPS con Docker y Coolify, por Luis Andrés.",
  },
  en: {
    title: "Web Development, AI & n8n · Luis Andrés (LANDRES)",
    description:
      "Full-stack web development (WordPress, Elementor, Bricks, Next.js, React, Astro, PHP, Node.js), AI and n8n automation, and VPS servers with Docker and Coolify, by Luis Andrés.",
  },
} as const;

export const Route = createFileRoute("/$lang/web")({
  head: ({ params }) => {
    const lang = params.lang as Locale;
    return buildSeo({
      lang,
      path: "/web",
      image: ogImagePath("/uploads/art-of-flavors-mockup.webp"),
      ...WEB_SEO[lang],
    });
  },
  component: WebPortfolioPage,
});

export function WebPortfolioPage() {
  const { lang, t } = useI18n();

  const [activeTab, setActiveTab] = useState<string>("all");

  const webProjects: ProjectDetail[] = Object.values(projectsData).filter((p) =>
    ["web", "ui", "devops"].includes(p.category),
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.05 },
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    const timer = setTimeout(() => {
      elements.forEach((el) => el.classList.add("is-visible"));
    }, 150);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [activeTab]);

  const categories = [
    {
      key: "all",
      label: tx(lang, "Todo en Web & UI", "All Web & UI"),
      count: webProjects.length,
    },
    {
      key: "web",
      label: tx(lang, "Desarrollo Web & Apps", "Web Dev & Apps"),
      count: webProjects.filter((p) => p.category === "web").length,
    },
    {
      key: "ui",
      label: tx(lang, "Diseño UI/UX (Figma)", "UI/UX Design (Figma)"),
      count: webProjects.filter((p) => p.category === "ui").length,
    },
    {
      key: "devops",
      label: "DevOps & Cloud",
      count: webProjects.filter((p) => p.category === "devops").length,
    },
  ];

  const filteredProjects =
    activeTab === "all" ? webProjects : webProjects.filter((p) => p.category === activeTab);

  return (
    <main className="grain bg-canvas text-ink min-h-screen">
      {/* Header Section */}
      <section className="px-6 pb-12 pt-32 md:pt-40">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 border-b border-ink/10 pb-12">
            {/* Top Navigation */}
            <div>
              <Link
                to="/$lang"
                params={{ lang }}
                className="story-link text-xs font-semibold uppercase tracking-[0.25em] text-muted w-fit"
              >
                ← {t.ui.home}
              </Link>
            </div>

            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent mb-4">
                  <Code2 className="size-3.5" />
                  <span>Web Developer · AI/n8n · Servers</span>
                </div>
                <h1 className="font-serif text-5xl tracking-tight text-ink md:text-7xl lg:text-8xl">
                  {tx(lang, "Desarrollo Web, IA & n8n", "Web Development, AI & n8n")}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
                  {tx(
                    lang,
                    "Plataformas digitales de alto rendimiento con WordPress (Elementor, Bricks), React, Next.js, Astro, sistemas de diseño en Figma e infraestructura en servidores Linux. También automatizaciones con IA y n8n.",
                    "High-performance digital platforms with WordPress (Elementor, Bricks), React, Next.js, Astro, Figma design systems and Linux server infrastructure. Plus AI and n8n automation.",
                  )}
                </p>
              </div>

              {/* Filter Tabs */}
              <div className="w-full lg:w-auto">
                <div className="flex max-w-full items-center gap-1.5 overflow-x-auto p-1 no-scrollbar rounded-xl border border-ink/10 bg-surface/80 shadow-sm backdrop-blur-md">
                  {categories.map((cat) => {
                    const isActive = activeTab === cat.key;
                    return (
                      <button
                        key={cat.key}
                        type="button"
                        onClick={() => setActiveTab(cat.key)}
                        className={`group relative flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-200 active:scale-95 ${
                          isActive
                            ? "bg-ink text-canvas shadow-sm"
                            : "text-muted hover:bg-ink/5 hover:text-ink"
                        }`}
                      >
                        <span
                          className={`size-1.5 rounded-full transition-colors ${
                            isActive ? "bg-accent" : "bg-muted/40 group-hover:bg-accent"
                          }`}
                        />
                        <span>{cat.label}</span>
                        <span className="text-[10px] opacity-60">({cat.count})</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid - 2 Columns */}
      <section className="px-6 pb-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
            {filteredProjects.map((item) => {
              const titleStr =
                typeof item.title === "object" ? item.title[lang] || item.title.es : item.title;
              const subtitleStr =
                typeof item.subtitle === "object"
                  ? item.subtitle[lang] || item.subtitle.es
                  : item.subtitle;
              const catLabelStr =
                typeof item.categoryLabel === "object"
                  ? item.categoryLabel[lang] || item.categoryLabel.es
                  : item.categoryLabel;

              return (
                <Link
                  key={item.id}
                  to="/$lang/projects/$projectId"
                  params={{ lang, projectId: item.id }}
                  data-cursor="project"
                  className="group flex flex-col justify-between cursor-pointer"
                >
                  <article className="flex flex-col justify-between h-full">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface ring-1 ring-ink/5 shadow-sm transition-all duration-500 group-hover:shadow-xl">
                      <img
                        src={item.coverImage}
                        alt={titleStr}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
                      />
                      <div className="absolute left-4 top-4 rounded-full bg-canvas/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-ink backdrop-blur-md shadow-sm">
                        {catLabelStr}
                      </div>

                      {item.liveUrl && (
                        <div className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-canvas shadow-sm">
                          {t.ui.liveSite}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-2.5 pt-5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-muted">{item.year}</span>
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted group-hover:text-accent transition-colors">
                          {item.client}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-1 font-medium">
                        {titleStr}
                      </h3>
                      <p className="line-clamp-2 text-base font-light leading-relaxed text-ink/80 md:text-lg">
                        {subtitleStr}
                      </p>

                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {item.techStack?.slice(0, 4).map((tech, idx) => (
                          <span
                            key={idx}
                            className="rounded-full bg-ink/5 px-2.5 py-0.5 text-xs text-ink/70"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer Contact */}
      <ContactSection
        badge={t.ui.availableForProjects2026}
        titleLine1={tx(lang, "¿Planeando un sitio web?", "Planning a web platform?")}
        titleLine2={tx(lang, "Construyámoslo juntos.", "Let's build it together.")}
        subtitle={tx(
          lang,
          "Escríbeme para cotizar tu sitio web (WordPress o Next.js), una automatización con IA y n8n, o tus servidores VPS con Docker y Coolify.",
          "Message me to scope your website (WordPress or Next.js), an AI and n8n automation, or your VPS servers with Docker and Coolify.",
        )}
        formContainerClassName="w-full max-w-2xl text-left"
        showContactInfo={false}
      />
    </main>
  );
}
