import { notFound } from 'next/navigation';
import SolutionPage from "@/locales/de/components/SolutionPage";
import { solutionPages } from "@/locales/de/data/site";
import { metadataForRoute } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';
export function generateStaticParams() {
  return Object.keys(solutionPages).map(slug => ({
    slug
  }));
}
export async function generateMetadata({
  params
}) {
  const {
    slug
  } = await params;
  const page = solutionPages[slug];
  if (!page) {
    return {};
  }
  return metadataForRoute('de', `/solutions/${slug}`, {
    title: page.eyebrow,
    description: page.intro
  });
}
export default async function SolutionRoute({
  params
}) {
  const {
    slug
  } = await params;
  const page = solutionPages[slug];
  if (!page) {
    notFound();
  }
  return (
    <>
      <JsonLd data={breadcrumbSchema('de', [
        { name: 'Startseite', path: '/' },
        { name: 'Lösungen', path: '/solutions' },
        { name: page.eyebrow, path: `/solutions/${slug}` }
      ])} />
      <JsonLd data={serviceSchema('de', slug, page)} />
      <SolutionPage page={page} />
    </>
  );
}
