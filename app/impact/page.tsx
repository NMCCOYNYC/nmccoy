import Image from "next/image";
import { Footer } from "@/components/Footer";
import { FadeIn } from "@/components/FadeIn";
import { CtaSection } from "@/components/StatsBand";
import { PageHeroDark } from "@/components/PageHeroDark";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Impact",
  description:
    "Each NMCCOY collection begins with a place. A portion of proceeds from Carried Light has been designated to support the Heard Museum in Phoenix, Arizona.",
  path: "/impact",
});

const FUTURE_FOCI = [
  {
    num: "01",
    label: "Artist Collaboration",
    body: "Inviting artists and makers to bring new perspectives into the world of NMCCOY.",
  },
  {
    num: "02",
    label: "Cultural Preservation",
    body: "Supporting the art, traditions, and institutions connected to the places that inspire us.",
  },
  {
    num: "03",
    label: "Conservation",
    body: "Giving back to the landscapes and environments behind each collection.",
  },
] as const;

export default function ImpactPage() {
  return (
    <>
      <PageHeroDark
        className="page-hero-dark--impact"
        title="Impact"
        subhead="Every collection should leave something meaningful behind."
        videoSrc="/impact/arizona-roads.mp4"
        liftOnScroll
      />

      <section className="impact-philosophy">
        <FadeIn variant="reveal">
          <p className="impact-philosophy__text">
            <span className="impact-philosophy__line">
              Each NMCCOY collection begins with a place, a story, and a perspective.{" "}
            </span>
            <span className="impact-philosophy__line">
              We believe giving back should extend that connection, supporting{" "}
            </span>
            <span className="impact-philosophy__line">
              the communities and landscapes that inspire the work.
            </span>
          </p>
        </FadeIn>
      </section>

      <section className="impact-commitment">
        <div className="impact-commitment__copy">
          <FadeIn variant="reveal" className="impact-commitment__block">
            <p className="eyebrow">Desert Illusions</p>
            <h2 className="impact-commitment__title">
              <span className="impact-commitment__line">Giving Back to</span>
              <span className="impact-commitment__line">the Southwest</span>
            </h2>
            <p className="impact-commitment__body">
              Rooted in the landscapes and cultural heritage of the American
              Southwest, Desert Illusions marks the beginning of NMCCOY&apos;s
              commitment to giving back.
            </p>
            <p className="impact-commitment__body">
              A portion of proceeds from Carried Light has been designated to
              support the Heard Museum in Phoenix, Arizona, with an inaugural
              contribution planned. The museum&apos;s dedication to advancing
              American Indian art, supporting Indigenous artists and preserving
              cultural heritage reflects our desire to give back to the region
              that inspired this collection.
            </p>
          </FadeIn>
        </div>
        <div className="impact-commitment__visual">
          <Image
            src="/impact/giving-back-southwest.jpg"
            alt="Red rock formations in the American Southwest at golden hour"
            fill
            className="impact-commitment__fill"
            style={{ objectFit: "cover", objectPosition: "center 40%" }}
            sizes="(max-width: 960px) 100vw, 50vw"
          />
        </div>
      </section>

      <section className="impact-future">
        <FadeIn variant="reveal" className="impact-future__intro">
          <p className="eyebrow">From Collection to Collection</p>
          <p className="impact-future__statement">
            <span className="impact-future__line">
              As NMCCOY evolves, giving will follow the stories{" "}
            </span>
            <span className="impact-future__line">
              behind each collection, with a focus on artist{" "}
            </span>
            <span className="impact-future__line">
              collaboration, cultural preservation, and conservation.
            </span>
          </p>
        </FadeIn>
        <div className="impact-future__index">
          {FUTURE_FOCI.map((item, i) => (
            <FadeIn key={item.num} variant="rise" delay={0.12 + i * 0.1}>
              <div className="impact-future__item">
                <p className="impact-future__num">{item.num}</p>
                <h3 className="impact-future__label">{item.label}</h3>
                <p className="impact-future__body">{item.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="impact-portrait">
        <FadeIn variant="rise">
          <figure className="impact-portrait__figure">
            <div className="impact-portrait__media">
              <Image
                src="/impact/hubbell-weavers.jpg"
                alt="Diné weavers at a loom at Hubbell Trading Post National Historic Site, Arizona"
                fill
                className="impact-portrait__fill"
                style={{ objectFit: "cover", objectPosition: "center center" }}
                sizes="(max-width: 960px) 80vw, 54vw"
              />
            </div>
            <figcaption className="impact-portrait__caption">
              <span className="impact-portrait__credit">
                Diné weavers at Hubbell Trading Post National Historic Site,
                Arizona
              </span>
              <span className="impact-portrait__source">
                National Park Service
              </span>
            </figcaption>
          </figure>
        </FadeIn>
      </section>

      <CtaSection
        className="cta-section--quiet"
        eyebrow="Collection No. 1"
        title={
          <>
            Enter the World of
            <br />
            Desert Illusions
          </>
        }
      />
      <Footer />
    </>
  );
}
