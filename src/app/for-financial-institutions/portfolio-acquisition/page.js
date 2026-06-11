import PageHero from "@/components/sections/layout/PageHero";
import FeatureGrid from "@/components/sections/FeatureGrid";
import Wrapper from "@/components/sections/layout/Wrapper";
import {
  getPortfolioAcquisitionPage,
  getPortfolioItems,
} from "@/lib/wordpress";
import CtaBanner from "@/components/sections/CtaBanner";

export default async function PortfolioAcquisitionPage() {
  const [page, portfolioItems] = await Promise.all([
    getPortfolioAcquisitionPage(),
    getPortfolioItems(),
  ]);

  return (
    <main>
      <PageHero
        pathname="/for-financial-institutions/portfolio-acquisition"
        eyebrow={page?.pageHero?.pageheroeyebrow}
        title={page?.pageHero?.pageherotitle}
        description={page?.pageHero?.pageherodescription}
      />
      <section className="pb-16 max-sm:pb-10">
        <Wrapper>
          <FeatureGrid items={portfolioItems} cols={3} variant="steps" />
        </Wrapper>
      </section>
      <CtaBanner
        eyebrow={page?.ctaBanner?.ctabannereyebrow}
        title={page?.ctaBanner?.ctabannertitle}
        description={page?.ctaBanner?.ctabannerdescription}
        cta2Label={page?.ctaBanner?.ctabannercta2label}
        cta2Url="/for-financial-institutions/contact-acquisitions-team"
      />
    </main>
  );
}
