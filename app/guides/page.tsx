import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbs, JsonLd } from "@/components/article-page";
import { SitePage } from "@/components/site-page";
import { StarPath } from "@/components/star-path";
import { GUIDES } from "@/content/guides";

const title = "Bible Study Guides With Worked Examples | Unfold";
const description = "Clear guides to starting a daily devotional, SOAP, Lectio Divina, inductive study, verse mapping, and praying the Psalms, each with a finished example.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides" },
  openGraph: { title, description, url: "/guides", type: "website", images: [{ url: "/opengraph-image", alt: "Unfold: a personal Bible study app" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/twitter-image"] },
};

export default function GuidesPage() {
  return (
    <SitePage invite opening={<>
      <h1>Bible study guides</h1>
      <p className="opening-lead">Simple ways to read, study, and pray with Scripture. Each guide has a finished example, and none of them needs an app.</p>
    </>}>
      <JsonLd graph={[breadcrumbs([{ name: "Guides", path: "/guides" }])]} />
      <ul className="shelf">
        {GUIDES.map((guide) => (
          <li key={guide.path}>
            <StarPath stars={guide.sections.length + 2} seed={guide.path} />
            <h2><Link href={guide.path}>{guide.name}</Link></h2>
            <p>{guide.description}</p>
          </li>
        ))}
      </ul>
      <p className="shelf-more">Looking for more? See <Link href="/methods">all 32 study methods in Unfold</Link>.</p>
    </SitePage>
  );
}
