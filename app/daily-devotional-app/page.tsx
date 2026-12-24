import { ArticlePage, articleMetadata } from "@/components/article-page";
import { DAILY_DEVOTIONAL } from "@/content/pages";

export const metadata = articleMetadata(DAILY_DEVOTIONAL);

export default function Page() {
  return <ArticlePage article={DAILY_DEVOTIONAL} />;
}
