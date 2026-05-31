import PageHero from "@/components/sections/layout/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import Wrapper from "@/components/sections/layout/Wrapper";
import { getAcquisitionsContactPage, getWalletTypes } from "@/lib/wordpress";

export default async function ContactAcquisitionsPage() {
  const [page, walletTypes] = await Promise.all([
    getAcquisitionsContactPage(),
    getWalletTypes(),
  ]);

  return (
    <main className="flex-1">
      <PageHero
        pathname="/for-financial-institutions/contact-acquisitions-team"
        eyebrow={page?.pageHero?.pageheroeyebrow}
        title={page?.pageHero?.pageherotitle}
        description={page?.pageHero?.pageherodescription}
      />
      <section className="pb-16 max-sm:pb-10">
        <Wrapper>
          <ContactForm
            formType="acquisitions"
            contactData={page?.contactPageFields}
            portfolioTypes={walletTypes}
          />
        </Wrapper>
      </section>
    </main>
  );
}
