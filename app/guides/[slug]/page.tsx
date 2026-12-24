import { notFound } from "next/navigation";
import { ArticlePage, articleMetadata } from "@/components/article-page";
import { GUIDES } from "@/content/guides";

type Props = { params: Promise<{ slug: string }> };

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return GUIDES.find((guide) => guide.path === `/guides/${slug}`) ?? notFound();
};

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.path.replace("/guides/", "") }));
}

export async function generateMetadata(props: Props) {
  return articleMetadata(await find(props));
}

export default async function GuidePage(props: Props) {
  return <ArticlePage article={await find(props)} />;
}
