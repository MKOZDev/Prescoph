// src/app/contact/page.js

import PageHero from "@/components/sections/layout/PageHero";
import Wrapper from "@/components/sections/layout/Wrapper";
import ContactCards from "@/components/sections/ContactCards";
import ContactOffice from "@/components/sections/ContactOffice";
import { getContactMainPage } from "@/lib/wordpress";

export default async function ContactPage() {
  const page = await getContactMainPage();
  const d = page?.contactPageMain;

  return (
    <main className="flex-1">
      <PageHero
        eyebrow={page?.pageHero?.pageheroeyebrow}
        title={page?.pageHero?.pageherotitle}
        description={page?.pageHero?.pageherodescription}
      />
      <section className="pb-16 max-sm:pb-10">
        <Wrapper>
          <ContactCards data={d} />
        </Wrapper>
      </section>
      <section className="pb-16 max-sm:pb-10">
        <Wrapper>
          <ContactOffice data={d} />
        </Wrapper>
      </section>
    </main>
  );
}
