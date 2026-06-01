import PageHero from "@/components/sections/layout/PageHero";
import Wrapper from "@/components/sections/layout/Wrapper";
import {
  getWorkWithUsPage,
  getWalletTypes,
  getWorkWithUsItems,
} from "@/lib/wordpress";

import WalletTypesList from "@/components/sections/WalletTypesList";
import FeatureGrid from "@/components/sections/FeatureGrid";
import Headline from "@/components/ui/Headline";
import CtaBanner from "@/components/sections/CtaBanner";

export default async function WorkWithUsPage() {
  const [page, walletTypes, workWithUsItems] = await Promise.all([
    getWorkWithUsPage(),
    getWalletTypes(),
    getWorkWithUsItems(),
  ]);

  return (
    <main>
      <PageHero
        pathname="/for-financial-institutions/work-with-us"
        eyebrow={page?.pageHero?.pageheroeyebrow}
        title={page?.pageHero?.pageherotitle}
        description={page?.pageHero?.pageherodescription}
      />
      <section className="pb-16 max-sm:pb-10">
        <Wrapper>
          <WalletTypesList
            items={walletTypes}
            eyebrow={page?.workWithUs?.walletsectioneyebrow}
            title={page?.workWithUs?.walletsectiontitle}
          />
        </Wrapper>
      </section>
      <section className="pb-16 max-sm:pb-10">
        <Wrapper>
          <Headline
            eyebrow={page?.workWithUs?.itemeyebrow}
            title={page?.workWithUs?.itemtitle}
            className="max-w-xl"
          />
          <FeatureGrid items={workWithUsItems} cols={3} />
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
