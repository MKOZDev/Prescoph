import PageHero from "@/components/sections/layout/PageHero";
import FeatureGrid from "@/components/sections/FeatureGrid";
import Wrapper from "@/components/sections/layout/Wrapper";
import {
  getHowCanWeHelpPage,
  getHowCanWeHelpItems,
  getCommitmentItems,
} from "@/lib/wordpress";
import CtaBanner from "@/components/sections/CtaBanner";
import CommitmentSection from "@/components/sections/CommitmentSection";
import Headline from "@/components/ui/Headline";

export default async function HowCanWeHelpPage() {
  const [page, items, commitmentItems] = await Promise.all([
    getHowCanWeHelpPage(),
    getHowCanWeHelpItems(),
    getCommitmentItems(),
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
          <Headline
            eyebrow="How Can We Help"
            title="What We Can Help With"
          ></Headline>
          <FeatureGrid items={items} cols={2} />
        </Wrapper>
      </section>
      <CommitmentSection
        commitment={page?.ourCommitment}
        items={commitmentItems}
      />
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
