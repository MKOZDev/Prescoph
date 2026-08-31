import PageHero from "@/components/sections/layout/PageHero";
import FeatureGrid from "@/components/sections/FeatureGrid";
import Wrapper from "@/components/sections/layout/Wrapper";
import {
  getWhyPartnerWithUsPage,
  getPartnerBenefits,
  getBusinessPartnerWhyPartnerWithUs,
} from "@/lib/wordpress";
import BusinessPartners from "@/components/sections/BusinessPartners";

export default async function WhyPartnerWithUsPage() {
  const [page, items, partners] = await Promise.all([
    getWhyPartnerWithUsPage(),
    getPartnerBenefits(),
    getBusinessPartnerWhyPartnerWithUs(),
  ]);
  const partnerItemss = partners.map((p) => ({
    id: p.id,
    title: p.title,
    subtitle: p.category,
    image: p.image,
    imageAlt: p.imageAlt,
    link: p.link,
  }));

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
      <BusinessPartners
        eyebrow="Business Partners"
        title="Working with trusted partners."
        items={partnerItemss}
      />
    </main>
  );
}
