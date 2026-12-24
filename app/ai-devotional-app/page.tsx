import { ArticlePage, articleMetadata } from "@/components/article-page";
import { AI_DEVOTIONAL } from "@/content/pages";

export const metadata = articleMetadata(AI_DEVOTIONAL);

export default function Page() {
  return <ArticlePage article={AI_DEVOTIONAL} />;
}
