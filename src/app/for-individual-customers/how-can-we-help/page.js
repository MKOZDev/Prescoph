import PageHero from "@/components/sections/layout/PageHero";
import FeatureGrid from "@/components/sections/FeatureGrid";
import Wrapper from "@/components/sections/layout/Wrapper";
import { getHowCanWeHelpPage, getHowCanWeHelpItems } from "@/lib/wordpress";
import CtaBanner from "@/components/sections/CtaBanner";

export default async function HowCanWeHelpPage() {
  const [page, items] = await Promise.all([
    getHowCanWeHelpPage(),
    getHowCanWeHelpItems(),
  ]);

  return (
    <main>
      <PageHero
        pathname="/for-individual-customers/how-can-we-help"
        eyebrow={page?.pageHero?.pageheroeyebrow}
        title={page?.pageHero?.pageherotitle}
        description={page?.pageHero?.pageherodescription}
      />
      <section className="pb-16 max-sm:pb-10">
        <Wrapper>
          <FeatureGrid items={items} cols={2} />
        </Wrapper>
      </section>
      <CtaBanner
        eyebrow={page?.ctaBanner?.ctabannereyebrow}
        title={page?.ctaBanner?.ctabannertitle}
        description={page?.ctaBanner?.ctabannerdescription}
        cta1Label={page?.ctaBanner?.ctabannercta1label}
        cta1Url="/for-individual-customers/contact"
        cta2Label={page?.ctaBanner?.ctabannercta2label}
        cta2Url="/for-individual-customers/faq"
      />
    </main>
  );
}
