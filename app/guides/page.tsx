import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbs, JsonLd, PageShell } from "@/components/article-page";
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
    <PageShell>
      <JsonLd graph={[breadcrumbs([{ name: "Guides", path: "/guides" }])]} />
      <h1 className="font-serif text-4xl sm:text-6xl leading-tight mb-7">Bible study guides</h1>
      <p className="text-xl leading-relaxed text-foreground/90">Simple ways to read, study, and pray with Scripture. Each guide has a finished example, and none of them needs an app.</p>
      <ul className="mt-14 divide-y divide-border border-t border-border">
        {GUIDES.map((guide) => (
          <li key={guide.path} className="py-8">
            <h2 className="font-serif text-2xl mb-2"><Link href={guide.path} className="hover:underline underline-offset-4">{guide.name}</Link></h2>
            <p className="text-muted-foreground leading-relaxed">{guide.description}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-muted-foreground">Looking for more? See <Link href="/methods" className="text-gold-accent underline underline-offset-4">all 32 study methods in Unfold</Link>.</p>
    </PageShell>
  );
}
