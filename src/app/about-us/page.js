import PageHero from "@/components/sections/layout/PageHero";
import HistoryTimeline from "@/components/sections/HistoryTimeline";
import FeatureGrid from "@/components/sections/FeatureGrid";
import Headline from "@/components/ui/Headline";
import Wrapper from "@/components/sections/layout/Wrapper";
import LeadershipSection from "@/components/sections/LeadershipSection";

import {
  getAboutUsPage,
  getHistoryItems,
  getValueItems,
  getLeadershipItems,
} from "@/lib/wordpress";

export default async function AboutUsPage() {
  const [page, historyItems, valueItems, leadershipItems] = await Promise.all([
    getAboutUsPage(),
    getHistoryItems(),
    getValueItems(),
    getLeadershipItems(),
  ]);

  return (
    <main className="flex-1">
      <PageHero
        eyebrow={page?.pageHero?.pageheroeyebrow}
        title={page?.pageHero?.pageherotitle}
        description={page?.pageHero?.pageherodescription}
      />
      <section className="pb-16 max-sm:pb-10">
        <Wrapper>
          <HistoryTimeline
            items={historyItems}
            eyebrow={page?.aboutUs?.historyeyebrow}
            title={page?.aboutUs?.historytitle}
          />
        </Wrapper>
      </section>
      <LeadershipSection
        section={page?.leadershipsection}
        items={leadershipItems}
      />
      <section className="pb-16 max-sm:pb-10">
        <Wrapper>
          <Headline
            eyebrow={page?.aboutUs?.valueseyebrow}
            title={page?.aboutUs?.valuestitle}
            className="max-w-xl"
          />
          <FeatureGrid items={valueItems} cols={4} variant="steps" />
        </Wrapper>
      </section>
    </main>
  );
}
