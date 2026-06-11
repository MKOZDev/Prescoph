import PageHero from "@/components/sections/layout/PageHero";
import FeatureGrid from "@/components/sections/FeatureGrid";
import Wrapper from "@/components/sections/layout/Wrapper";
import { getWhyPartnerWithUsPage, getPartnerBenefits } from "@/lib/wordpress";

export default async function WhyPartnerWithUsPage() {
  const [page, items] = await Promise.all([
    getWhyPartnerWithUsPage(),
    getPartnerBenefits(),
  ]);

  return (
    <main>
      <PageHero
        pathname="/for-financial-institutions/why-partner-with-us"
        eyebrow={page?.pageHero?.pageheroeyebrow}
        title={page?.pageHero?.pageherotitle}
        description={page?.pageHero?.pageherodescription}
      />
      <section className="pb-16 max-sm:pb-10">
        <Wrapper>
          <FeatureGrid items={items} cols={3} variant="isdark" />
        </Wrapper>
      </section>
    </main>
  );
}
