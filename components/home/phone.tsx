import Image, { type StaticImageData } from "next/image";
import type { Ref } from "react";
import companion from "./shots/companion.webp";
import journal from "./shots/journal.webp";
import psalm from "./shots/psalm.webp";
import readingBar from "./shots/reading-bar.webp";
import readingPage from "./shots/reading-page.webp";
import readingTabs from "./shots/reading-tabs.webp";
import today from "./shots/today.webp";

function Shot({ src, className, first }: { src: StaticImageData; className?: string; first?: boolean }) {
  return <Image src={src} alt="" className={className} loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : "auto"} />;
}

/** Real screens of the app, one on top of the other. `DayStory` decides which one shows. */
export function Phone({ ref }: { ref: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className="phone" aria-hidden="true">
      <div className="phone-glass">
        <div className="phone-screen" data-screen><Shot src={today} first /></div>
        <div className="phone-screen is-paper" data-screen>
          <div className="phone-scroll"><Shot src={readingPage} /></div>
          <Shot src={readingBar} className="phone-bar" />
          <Shot src={readingTabs} className="phone-tabs" />
        </div>
        <div className="phone-screen is-paper" data-screen><Shot src={psalm} /></div>
        <div className="phone-screen" data-screen><Shot src={companion} /></div>
        <div className="phone-screen" data-screen><Shot src={journal} /></div>
        <div className="phone-status"><span>9:41</span><i /><svg viewBox="0 0 54 12" fill="currentColor"><rect x="0" y="7" width="3" height="5" rx="1" /><rect x="5" y="4.5" width="3" height="7.5" rx="1" /><rect x="10" y="2" width="3" height="10" rx="1" /><rect x="30" y=".5" width="21" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".45" /><rect x="32" y="2.5" width="17" height="7" rx="2" /><rect x="52" y="4" width="1.6" height="4" rx=".8" opacity=".5" /></svg></div>
        <div className="phone-gleam" />
      </div>
    </div>
  );
}
