import ComparisonSection from "./ComparisonSection";
import CtaSection from "./CtaSection";
import DiagramSection from "./DiagramSection";
import FactsSection from "./FactsSection";
import GallerySection from "./GallerySection";
import HeroSection from "./HeroSection";
import MaterialitySection from "./MaterialitySection";
import ParallaxCardsSection from "./ParallaxCardsSection";
import PrinciplesSection from "./PrinciplesSection";
import StickySplitSection from "./StickySplitSection";
import TransitionSection from "./TransitionSection";

const registry = {
  hero: HeroSection,
  "sticky-split": StickySplitSection,
  transition: TransitionSection,
  comparison: ComparisonSection,
  principles: PrinciplesSection,
  "parallax-cards": ParallaxCardsSection,
  materiality: MaterialitySection,
  diagrams: DiagramSection,
  gallery: GallerySection,
  facts: FactsSection,
  cta: CtaSection,
};

export default function CompanyProfileSectionRenderer({ section }) {
  const Component = registry[section.kind];

  if (!Component) return null;

  return <Component section={section} />;
}
