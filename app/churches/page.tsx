import { ArticlePage, articleMetadata } from "@/components/article-page";
import { CHURCHES } from "@/content/churches";

export const metadata = articleMetadata(CHURCHES);

export default function Page() {
  return <ArticlePage article={CHURCHES} />;
}
