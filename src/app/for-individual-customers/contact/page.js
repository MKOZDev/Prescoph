import PageHero from "@/components/sections/layout/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import Wrapper from "@/components/sections/layout/Wrapper";
import { getIndividualContactPage } from "@/lib/wordpress";

export default async function ContactPage() {
  const page = await getIndividualContactPage();

  return (
    <main>
      <PageHero
        pathname="/for-individual-customers/contact"
        eyebrow={page?.pageHero?.pageheroeyebrow}
        title={page?.pageHero?.pageherotitle}
        description={page?.pageHero?.pageherodescription}
      />
      <section className="pb-16 max-sm:pb-10">
        <Wrapper>
          <ContactForm
            formType="individual"
            contactData={page?.contactPageFields}
          />
        </Wrapper>
      </section>
    </main>
  );
}
