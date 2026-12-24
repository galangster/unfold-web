import { ArticlePage, articleMetadata } from "@/components/article-page";
import { BEST_DEVOTIONAL_APPS } from "@/content/pages";

export const metadata = articleMetadata(BEST_DEVOTIONAL_APPS);

export default function Page() {
  return <ArticlePage article={BEST_DEVOTIONAL_APPS} />;
}
