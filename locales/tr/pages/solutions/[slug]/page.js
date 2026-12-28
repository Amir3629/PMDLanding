import { notFound } from 'next/navigation';
import SolutionPage from "@/locales/tr/components/SolutionPage";
import { solutionPages } from "@/locales/tr/data/site";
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
  if (!page) return {};
  return {
    title: page.eyebrow,
    description: page.intro
  };
}
export default async function SolutionRoute({
  params
}) {
  const {
    slug
  } = await params;
  const page = solutionPages[slug];
  if (!page) notFound();
  return (
    <>
      <JsonLd data={breadcrumbSchema('tr', [
        { name: 'Ana Sayfa', path: '/' },
        { name: 'Çözümler', path: '/solutions' },
        { name: page.eyebrow, path: `/solutions/${slug}` }
      ])} />
      <JsonLd data={serviceSchema('tr', slug, page)} />
      <SolutionPage page={page} />
    </>
  );
}
