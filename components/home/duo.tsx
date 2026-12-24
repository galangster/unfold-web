import Image from "next/image";
import inside from "./shots/duo-read.webp";
import { skyAt } from "./sky-at";
import { StepWords } from "./step-words";

/** The iPhone Duo's own moment: it opens as you scroll. */
export function Duo() {
  return (
    <section id="duo" data-phone="duo" className="step duo tone-night" {...skyAt({ horizon: 0.86, narrow: 0.94, sun: -0.05, glow: 0.8, stars: 1 })}>
      <StepWords>
        <h2>It opens like a book.</h2>
        <div>
          <p>On iPhone Duo, today’s reading is on the left and your reflection is on the right. Close it, and Unfold fits the outside screen too.</p>
        </div>
        <Image src={inside} alt="Unfold open on an iPhone Duo: the reading, Mercy keeps its hours, on the left page and a reflection question on the right" className="duo-shot" loading="lazy" />
      </StepWords>
    </section>
  );
}
