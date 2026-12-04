import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CaseStudyBody from "@/components/CaseStudyBody";
import {
  ScreenshotTrigger,
  ScreenshotViewerProvider,
} from "@/components/ScreenshotViewer";
import {
  getProjectBySlug,
  getProjects,
  getPublishedSlugs,
} from "@/lib/projects";
import type { ProjectImage } from "@/types/project";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// No `Date` here on purpose: Cache Components treats `new Date()`/
// `Date.parse()` as a dynamic, request-time value. A plain string split
// keeps this page fully prerenderable.
function formatStartDate(startDate: string) {
  const [year, month] = startDate.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

// getPublishedSlugs(), not getProjects(): this runs at build time with
// no incoming request, so it can't use the cookie-aware Supabase client
// getProjects() needs (src/lib/projects.ts). Cache Components requires
// at least one static param, and build-time validation only covers the
// params returned here — both reasons every published project must be
// listed, which getPublishedSlugs() guarantees.
export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};

  const title = `${project.title} · John Kenneth Juralbal`;
  return {
    title,
    description: project.summary,
    // A page-level `openGraph` object replaces the root layout's
    // entirely rather than merging into it (confirmed by checking the
    // rendered <head> — og:image came back empty without this), so the
    // site-wide opengraph-image.png has to be repeated here explicitly.
    // Neither project has its own OG image yet.
    openGraph: {
      type: "website",
      title,
      description: project.summary,
      url: `/projects/${slug}`,
      images: "/opengraph-image.png",
    },
  };
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const projects = await getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  // Wraps from the last project back to the first, per the spec's "Done
  // when" checklist.
  const nextProject = projects[(index + 1) % projects.length];

  // One combined set for the click-to-enlarge viewer: the cover first
  // (if set), then the gallery — so stepping past the last gallery
  // image wraps back to the cover, not just within the gallery.
  const viewerImages: ProjectImage[] = [
    ...(project.coverImage
      ? [
          {
            src: project.coverImage,
            alt: `${project.title} screenshot`,
            caption: "",
          },
        ]
      : []),
    ...project.images,
  ];
  const galleryOffset = project.coverImage ? 1 : 0;

  return (
    <article className="mx-auto flex max-w-[800px] flex-col gap-8 px-5 pt-8 pb-16">
      <div className="flex flex-col gap-4">
        <Link
          href="/#projects"
          className="text-muted flex min-h-11 items-center self-start text-[15px] font-medium"
        >
          ← Back to projects
        </Link>
        <h1 className="text-[32px] leading-[1.12] tracking-[-0.02em] md:text-[44px]">
          {project.title}
        </h1>
        <p className="text-muted text-[17px] leading-[1.6] md:text-lg">
          {project.summary}
        </p>
      </div>

      {/* auto-fit in the mockup is a loose value; the written spec's
          "two columns on phones, four on desktop" is specific, so that
          wins (CLAUDE.md). */}
      <dl className="border-border bg-surface grid grid-cols-2 gap-[18px] rounded-xl border p-5 md:grid-cols-4">
        <div>
          <dt className="text-muted text-xs font-semibold tracking-[0.06em] uppercase">
            Role
          </dt>
          <dd className="mt-1.5 leading-[1.5]">{project.role}</dd>
        </div>
        <div>
          <dt className="text-muted text-xs font-semibold tracking-[0.06em] uppercase">
            Stack
          </dt>
          <dd className="mt-1.5 leading-[1.5]">
            {project.stackDetails ?? project.stack.join(", ")}
          </dd>
        </div>
        <div>
          <dt className="text-muted text-xs font-semibold tracking-[0.06em] uppercase">
            Status
          </dt>
          <dd className="mt-1.5 leading-[1.5]">
            {project.status}
            {project.statusNote && ` · ${project.statusNote}`}
          </dd>
        </div>
        <div>
          <dt className="text-muted text-xs font-semibold tracking-[0.06em] uppercase">
            Started
          </dt>
          <dd className="mt-1.5 leading-[1.5]">
            {formatStartDate(project.startDate)}
          </dd>
        </div>
      </dl>

      {project.demoVideoUrl && (
        <a
          href={project.demoVideoUrl}
          target="_blank"
          rel="noreferrer"
          className="bg-accent text-on-accent flex min-h-11 items-center justify-center rounded-[10px] px-6 py-3.5 text-center font-semibold"
        >
          Watch the demo video
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}

      <ScreenshotViewerProvider images={viewerImages}>
        <div className="bg-chip overflow-hidden rounded-[14px]">
          {project.coverImage ? (
            // Natural aspect ratio, not `fill`+`object-cover`: real
            // screenshots are whatever shape the app's UI is (this one is
            // ~2.1:1), not 16:9. Forcing 16:9 cropped the edges and, since
            // `sizes` requests a box narrower than the upscaled crop,
            // stretched a smaller file to fill it — blurry text. width/
            // height here are just a placeholder ratio so the browser
            // reserves space before the real image loads (we don't store
            // actual dimensions); `h-auto` lets it settle to its own shape
            // once it does.
            <ScreenshotTrigger index={0} label={`${project.title} screenshot`}>
              <Image
                src={project.coverImage}
                alt={`${project.title} screenshot`}
                width={1600}
                height={900}
                quality={90}
                sizes="(min-width: 840px) 760px, 100vw"
                className="h-auto w-full"
              />
            </ScreenshotTrigger>
          ) : (
            // Same placeholder-until-set choice as the project card
            // (04-projects-section.md) — no cover screenshots exist yet,
            // so there's no real shape to show; keep the mockup's 16:9 box.
            <div aria-hidden="true" className="aspect-video size-full" />
          )}
        </div>

        <CaseStudyBody body={project.body} />

        {/* Hidden rather than an empty heading — neither project has
            screenshots yet (see docs/build-notes.md Open items). */}
        {project.images.length > 0 && (
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl md:text-[28px]">Screenshots</h2>
            <div className="grid items-start gap-[18px] md:grid-cols-2">
              {project.images.map((image, i) => (
                <figure key={image.src} className="flex flex-col gap-2">
                  <div className="bg-chip overflow-hidden rounded-xl">
                    {/* Same natural-aspect reasoning as the cover image
                        above — these are screenshots too, not 4:3 photos. */}
                    <ScreenshotTrigger
                      index={galleryOffset + i}
                      label={image.alt}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={1600}
                        height={1200}
                        quality={90}
                        sizes="(min-width: 768px) 380px, 100vw"
                        className="h-auto w-full"
                      />
                    </ScreenshotTrigger>
                  </div>
                  <figcaption className="text-muted text-sm">
                    {image.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
      </ScreenshotViewerProvider>

      <Link
        href={`/projects/${nextProject.slug}`}
        className="border-border bg-surface flex flex-col gap-1.5 rounded-2xl border p-5"
      >
        <span className="text-muted text-[13px] font-semibold tracking-[0.05em] uppercase">
          Next project
        </span>
        <span className="font-display text-xl font-semibold">
          {nextProject.title}
          <span aria-hidden="true"> →</span>
        </span>
      </Link>

      <Link
        href="/#projects"
        className="text-accent flex min-h-11 items-center self-start font-semibold"
      >
        ← Back to all projects
      </Link>
    </article>
  );
}
