import { ArticlePage, articleMetadata } from "@/components/article-page";
import { SAMPLES } from "@/content/samples";

export const metadata = articleMetadata(SAMPLES);

export default function Page() {
  return <ArticlePage article={SAMPLES} />;
}
