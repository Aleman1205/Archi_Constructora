import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import Container from "../../../shared/layout/Container";
import MediaFigure from "../../../shared/components/MediaFigure";
import SectionHeading from "../../../shared/components/SectionHeading";

function ParallaxCard({ card, index, total, progress }) {
  const segment = 1 / total;
  const start = index * segment;
  const enter = start + segment * 0.24;
  const settle = start + segment * 0.8;

  const y = useTransform(
    progress,
    [start, enter, settle],
    [260 - index * 18, 72 + index * 4, index * 28],
  );

  const opacity = useTransform(
    progress,
    [start, enter, settle],
    [0, 0, 1],
  );

  return (
    <motion.div
      className="absolute inset-x-0 top-0 origin-top will-change-transform"
      style={{
        y,
        opacity,
        zIndex: index + 1,
      }}
    >
      <MediaFigure
        asset={card.asset}
        className="aspect-[4/3] w-full bg-[#111012]"
      />
    </motion.div>
  );
}

export default function ParallaxCardsSection({ section }) {
  const sectionRef = useRef(null);
  const cards = section?.cards ?? [];

  if (!cards.length) return null;

  const totalCards = Math.max(cards.length, 1);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 1000,
    damping: 100,
    mass: 0.22,
  });

  const textStickyClass = "sticky top-10 self-start";
  const mediaStickyClass = "md:sticky md:top-20 md:self-start";
  const viewportHeightClass = "min-h-[70vh] md:h-[calc(100vh-7rem)]";
  const trackHeightVh = Math.max(220, totalCards * 220);

  return (
    <section
      id={section.id}
      ref={sectionRef}
      className="relative py-24 md:py-1"
      style={{ minHeight: `${trackHeightVh}vh` }}
    >
      <Container className="grid gap-8 md:grid-cols-[minmax(280px,0.78fr)_minmax(0,1.22fr)] md:items-start lg:gap-4">
        <div
          className="relative self-start"
          style={{ height: `${trackHeightVh}vh` }}
        >
          <div className={textStickyClass}>
            <div>
              <SectionHeading
                eyebrow={section.eyebrow}
                title={section.title}
                body={section.body}
              />
              {section.note ? (
                <p className="mt-6 max-w-md border-l border-[color:var(--color-border)] pl-4 text-xs leading-6 text-[color:var(--color-text-muted)]">
                  {section.note}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="relative self-start" style={{ height: `${trackHeightVh}vh` }}>
          <div className={mediaStickyClass}>
            <div className={`relative ${viewportHeightClass}`}>
              {cards.map((card, index) => (
                <ParallaxCard
                  key={`${card.asset?.src ?? "card"}-${index}`}
                  card={card}
                  index={index}
                  total={totalCards}
                  progress={smoothProgress}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
