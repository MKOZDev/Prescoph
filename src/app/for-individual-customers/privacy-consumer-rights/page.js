import PageHero from "@/components/sections/layout/PageHero";
import PrivacyRightsList from "@/components/sections/PrivacyRightsList";
import CtaBanner from "@/components/sections/CtaBanner";
import Wrapper from "@/components/sections/layout/Wrapper";
import {
  getPrivacyConsumerRightsPage,
  getPrivacyRightsItems,
} from "@/lib/wordpress";

export default async function PrivacyConsumerRightsPage() {
  const [page, items] = await Promise.all([
    getPrivacyConsumerRightsPage(),
    getPrivacyRightsItems(),
  ]);

  return (
    <main>
      <PageHero
        pathname="/for-individual-customers/privacy-consumer-rights"
        eyebrow={page?.pageHero?.pageheroeyebrow}
        title={page?.pageHero?.pageherotitle}
        description={page?.pageHero?.pageherodescription}
      />
      <section className="pb-16 max-sm:pb-10">
        <Wrapper className="!max-w-4xl">
          <PrivacyRightsList items={items} />
        </Wrapper>
      </section>
    </main>
  );
}
