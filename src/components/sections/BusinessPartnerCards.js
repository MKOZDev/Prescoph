import BusinessPartners from "@/components/sections/BusinessPartners";
import { getBusinessPartnerHowCanWeHelp } from "@/lib/getBusinessPartnerHowCanWeHelp";

export default async function Page() {
  const partners = await getBusinessPartnerHowCanWeHelp();

  const items = partners.map((p) => ({
    id: p.id,
    title: p.title,
    subtitle: p.category,
    image: p.image,
    imageAlt: p.imageAlt,
    link: p.link,
  }));

  return (
    <main>
      <BusinessPartners
        eyebrow="Business Partners"
        title="Working with trusted partners."
        description="We collaborate with established partners across the Philippine financial and professional services sector to support customers responsibly and resolve accounts fairly."
        items={items}
      />
    </main>
  );
}
