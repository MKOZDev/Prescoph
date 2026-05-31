import PageHero from "@/components/sections/layout/PageHero";
import FeatureGrid from "@/components/sections/FeatureGrid";
import Wrapper from "@/components/sections/layout/Wrapper";
import {
  getComplianceDataSecurityPage,
  getComplianceItems,
} from "@/lib/wordpress";

export default async function ComplianceDataSecurityPage() {
  const [page, items] = await Promise.all([
    getComplianceDataSecurityPage(),
    getComplianceItems(),
  ]);

  return (
    <main>
      <PageHero
        pathname="/for-financial-institutions/compliance-data-security"
        eyebrow={page?.pageHero?.pageheroeyebrow}
        title={page?.pageHero?.pageherotitle}
        description={page?.pageHero?.pageherodescription}
      />
      <section className="pb-16 max-sm:pb-10">
        <Wrapper>
          <FeatureGrid items={items} cols={5} variant="steps" />
        </Wrapper>
      </section>
    </main>
  );
}
