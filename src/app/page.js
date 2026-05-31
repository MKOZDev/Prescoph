import ContactedSection from "@/components/sections/ContactedSection";
import HeroSection from "@/components/sections/HeroSection";
import PortfoliosSection from "@/components/sections/PortfolioSection";
import WhereDoYouFit from "@/components/sections/WhereDoYouFit";
import WhyPresco from "@/components/sections/WhyPresco";
import { getHomePageData, getWhyPrescoItems } from "@/lib/wordpress";

export default async function Home() {
  const [{ page, trustBar }, whyPrescoItems] = await Promise.all([
    getHomePageData(),
    getWhyPrescoItems(),
  ]);

  return (
    <main>
      <HeroSection
        hero={page.heroSection}
        trustBar={trustBar}
        image={page.featuredImage?.node}
      />
      <WhereDoYouFit data={page.whereDoYouFit} />
      <WhyPresco data={page.whyPresco} items={whyPrescoItems} />
      <PortfoliosSection data={page.portfoliosSection}></PortfoliosSection>
      <ContactedSection data={page.contactedSection} />
    </main>
  );
}
