import PageHero from "@/components/sections/layout/PageHero";
import Wrapper from "@/components/sections/layout/Wrapper";
import ServicingList from "@/components/sections/ServicingList";
import { getPortfolioServicingPage, getServicingItems } from "@/lib/wordpress";

export default async function PortfolioServicingPage() {
  const [page, items] = await Promise.all([
    getPortfolioServicingPage(),
    getServicingItems(),
  ]);

  return (
    <main>
      <PageHero
        pathname="/for-financial-institutions/portfolio-servicing"
        eyebrow={page?.pageHero?.pageheroeyebrow}
        title={page?.pageHero?.pageherotitle}
        description={page?.pageHero?.pageherodescription}
      />
      <ServicingList items={items} />
    </main>
  );
}
