import PageHero from "@/components/sections/layout/PageHero";
import FaqAccordion from "@/components/sections/FaqAccordion";
import Wrapper from "@/components/sections/layout/Wrapper";
import { getFaqPage, getFaqItems } from "@/lib/wordpress";
import CtaBanner from "@/components/sections/CtaBanner";

export default async function FaqPage() {
  const [page, items] = await Promise.all([getFaqPage(), getFaqItems()]);

  return (
    <main>
      <PageHero
        pathname="/for-individual-customers/faq"
        eyebrow={page?.pageHero?.pageheroeyebrow}
        title={page?.pageHero?.pageherotitle}
        description={page?.pageHero?.pageherodescription}
      />
      <section className="pb-16 max-sm:pb-10">
        <Wrapper>
          <FaqAccordion items={items} />
        </Wrapper>
      </section>
      <CtaBanner
        eyebrow={page?.ctaBanner?.ctabannereyebrow}
        title={page?.ctaBanner?.ctabannertitle}
        description={page?.ctaBanner?.ctabannerdescription}
        cta1Label={page?.ctaBanner?.ctabannercta1label}
        cta1Url="/for-individual-customers/contact"
        cta2Label={page?.ctaBanner?.ctabannercta2label}
        cta2Url="/for-individual-customers/privacy-consumer-rights"
      />
    </main>
  );
}
