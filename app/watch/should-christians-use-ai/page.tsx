import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbs, inline, JsonLd } from "@/components/article-page";
import { SitePage } from "@/components/site-page";
import { VideoPlayer } from "@/components/video-player";
import { CHANNEL, CHAPTERS, CLIPS, EPISODE, POINTS, PRACTICE, RELATED, seconds, watchUrl } from "@/content/watch";

const { path, id, title, description, heading, summary, videoName, uploaded, duration, length } = EPISODE;
const url = `https://unfoldapp.co${path}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website", images: [{ url: "/opengraph-image", alt: "Unfold: a personal Bible study app" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/twitter-image"] },
};

export default function WatchPage() {
  return (
    <SitePage invite opening={<>
      <h1>{heading}</h1>
      <p className="opening-lead">{summary}</p>
      <div className="watch">
        <VideoPlayer id={id} title={`RESHAPED, Episode 13: ${heading}`} cover="RESHAPED, Episode 13" length={length} chapters />
        <div className="watch-credit">
          <p>By <a href={CHANNEL.url}>{CHANNEL.name}</a>, <time dateTime={uploaded}>November 29, 2026</time></p>
          <p><a href={watchUrl(id)}>Watch on YouTube</a></p>
          <p>Videos load from YouTube when you press play or choose a part of the conversation. YouTube then receives your IP address and may store data in your browser.</p>
        </div>
      </div>
    </>}>
      <JsonLd graph={[
        {
          "@type": "VideoObject",
          "@id": `${url}#video`,
          name: videoName,
          description,
          thumbnailUrl: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
          uploadDate: uploaded,
          duration,
          embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
          inLanguage: "en",
          creator: { "@type": "Organization", ...CHANNEL },
        },
        breadcrumbs([{ name: heading, path }]),
      ]} />

      <section aria-labelledby="summary">
        <h2 id="summary">What they say about faith and AI</h2>
        <ul className="points">{POINTS.map((point) => <li key={point}>{inline(point)}</li>)}</ul>
      </section>

      <section aria-labelledby="chapters">
        <h2 id="chapters">Find a part of the conversation</h2>
        <ol className="chapters">
          {CHAPTERS.map(({ at, name }) => (
            <li key={at}><a href={watchUrl(id, seconds(at))} data-start={seconds(at)}><span>{at}</span>{name}</a></li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="practice">
        <h2 id="practice">Try it with your next passage</h2>
        <p>These four steps are ours, drawn from the conversation. The first and last need no AI at all.</p>
        <ol className="steps">{PRACTICE.map(({ name, text }) => <li key={name}><strong>{name}.</strong> {inline(text)}</li>)}</ol>
      </section>

      <section aria-labelledby="clips">
        <h2 id="clips">Short clips from the episode</h2>
        <ul className="clips">
          {CLIPS.map((clip) => (
            <li key={clip.id}>
              <VideoPlayer id={clip.id} title={clip.name} cover={clip.name} length={clip.length} portrait />
              <a href={watchUrl(clip.id)} aria-label={`Watch on YouTube: ${clip.name}`}>Watch on YouTube</a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="about-episode">
        <h2 id="about-episode">About this episode</h2>
        <p>RESHAPED made and published this episode, and the videos are theirs. We make Unfold, and Nick is its founder, so this is not an independent review of the app.</p>
        <p>Some details may have changed since it was recorded. Unfold is for iPhone and iPad today, and <Link href="/#pricing">our pricing</Link> says what is free. YouTube has automatic captions and a transcript for the episode. We wrote the summary and the chapter list with the help of those captions.</p>
      </section>

      <nav aria-labelledby="related" className="read-next">
        <h2 id="related">Read next</h2>
        <ul>{RELATED.map(({ href, name }) => <li key={href}><Link href={href}>{name}</Link></li>)}</ul>
      </nav>
    </SitePage>
  );
}
