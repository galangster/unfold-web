import { ArticlePage, articleMetadata } from "@/components/article-page";
import { JOURNALING } from "@/content/pages";

export const metadata = articleMetadata(JOURNALING);

export default function Page() {
  return <ArticlePage article={JOURNALING} />;
}
