import ContactCards from "@/components/sections/ContactCards";
import CreateValue from "@/components/sections/CreateValue";
import HeritageSection from "@/components/sections/HeritageSection";
import HeroSection from "@/components/sections/HeroSection";
import Wrapper from "@/components/sections/layout/Wrapper";
import WhyPresco from "@/components/sections/WhyPresco";
import {
  getHomePageData,
  getContactMainPage,
  getWhyPrescoItems,
  getCreateValueItems,
} from "@/lib/wordpress";

export default async function Home() {
  const [homeData, whyPrescoItems, createValueItems, contactData] =
    await Promise.all([
      getHomePageData(),
      getWhyPrescoItems(),
      getCreateValueItems(),
      getContactMainPage(),
    ]);

  const { page, trustBar } = homeData;
  const d = contactData?.contactPageMain;

  return (
    <main>
      <HeroSection
        hero={page.heroSection}
        trustBar={trustBar}
        image={page.featuredImage?.node}
      />
      <WhyPresco data={page.whyPresco} items={whyPrescoItems} />
      <CreateValue
        data={page.createValue}
        items={createValueItems}
      ></CreateValue>
      <HeritageSection data={page?.heritageSection}></HeritageSection>
      <section className="pb-16 max-sm:pb-10">
        <Wrapper>
          <ContactCards data={d} />
        </Wrapper>
      </section>
    </main>
  );
}
