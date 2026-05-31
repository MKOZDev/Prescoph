// src/app/npc-compliance/page.js
import StaticContent from "@/components/sections/StaticContent";
import Wrapper from "@/components/sections/layout/Wrapper";
import { getStaticPage } from "@/lib/wordpress";

export default async function NpcCompliancePage() {
  const page = await getStaticPage("/npc-compliance/");
  return (
    <main className="flex-1">
      <section className="py-16 max-sm:py-10">
        <Wrapper>
          <h1 className="mb-10 max-sm:mb-6">{page?.title}</h1>
          <StaticContent content={page?.content} />
        </Wrapper>
      </section>
    </main>
  );
}
