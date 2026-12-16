import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/app/components/JsonLd";
import { getProjectBySlug } from "@/lib/portfolio-data";
import { formatGoogleDriveUrl } from "@/lib/gdrive";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: true },
    };
  }

  const canonical = `/projects/${project.slug}`;

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: project.title,
      description: project.description,
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const isSoftwareApplication = /app/i.test(project.category);
  const canonical = `${SITE_URL}/projects/${project.slug}`;

  return (
    <main className="min-h-screen bg-white px-6 py-16 text-gray-900 dark:bg-gray-900 dark:text-white">
      <article className="mx-auto max-w-4xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm">
          <ol className="flex flex-wrap items-center gap-2 text-gray-500 dark:text-gray-400">
            <li>
              <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/#projects"
                className="hover:text-blue-600 dark:hover:text-blue-400"
              >
                Projects
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-gray-900 dark:text-white">
              {project.title}
            </li>
          </ol>
        </nav>

        <header className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
            {project.category}
          </p>
          <h1 className="mb-5 text-4xl font-bold tracking-tight md:text-5xl">
            {project.title}
          </h1>
          <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            {project.description}
          </p>
          {project.tags.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-200"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </header>

        <div className="relative mb-12 aspect-video overflow-hidden rounded-3xl bg-gray-100 dark:bg-gray-800">
          <Image
            src={formatGoogleDriveUrl(project.thumbnailUrl)}
            alt={`${project.title} project preview`}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="grid gap-8">
          <section aria-labelledby="problem-heading">
            <h2 id="problem-heading" className="mb-3 text-2xl font-bold">
              Problem
            </h2>
            <p className="leading-relaxed text-gray-600 dark:text-gray-300">
              {project.problem || (
                <span className="italic text-gray-500">
                  [Placeholder: Add the verified problem this project addressed.]
                </span>
              )}
            </p>
          </section>
          <section aria-labelledby="approach-heading">
            <h2 id="approach-heading" className="mb-3 text-2xl font-bold">
              Approach
            </h2>
            <p className="leading-relaxed text-gray-600 dark:text-gray-300">
              {project.approach || (
                <span className="italic text-gray-500">
                  [Placeholder: Describe the actual approach used for this project.]
                </span>
              )}
            </p>
          </section>
          <section aria-labelledby="result-heading">
            <h2 id="result-heading" className="mb-3 text-2xl font-bold">
              Result
            </h2>
            <p className="leading-relaxed text-gray-600 dark:text-gray-300">
              {project.result || (
                <span className="italic text-gray-500">
                  [Placeholder: Add a verified result; do not include unsupported metrics.]
                </span>
              )}
            </p>
          </section>
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-gray-300 px-5 py-3 font-semibold hover:border-blue-500 dark:border-gray-600"
            >
              View Source
            </a>
          )}
          <Link
            href="/#projects"
            className="rounded-xl border border-gray-300 px-5 py-3 font-semibold hover:border-blue-500 dark:border-gray-600"
          >
            Back to projects
          </Link>
        </div>
      </article>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": isSoftwareApplication ? "SoftwareApplication" : "CreativeWork",
          name: project.title,
          description: project.description,
          url: canonical,
          image: `${SITE_URL}/opengraph-image`,
          creator: {
            "@type": "Person",
            name: "Muhammad Ahmed",
            url: SITE_URL,
          },
          keywords: project.tags,
          ...(isSoftwareApplication
            ? { applicationCategory: project.category }
            : {}),
        }}
      />
    </main>
  );
}
