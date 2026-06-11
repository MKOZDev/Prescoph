import Image from "next/image";
import Headline from "@/components/ui/Headline";
import Wrapper from "@/components/sections/layout/Wrapper";

export default function LeadershipSection({ section, items }) {
  if (!section || !items?.length) return null;

  return (
    <section className="pb-20 max-sm:pb-10">
      <Wrapper>
        <Headline eyebrow={section.label} title={section.heading} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-text/8 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-secondary/30 hover:shadow-lg"
            >
              <div className="relative bg-main aspect-[4/3] flex items-center justify-center">
                {item.image ? (
                  <Image
                    src={item.image.sourceUrl}
                    alt={item.image.altText || item.title}
                    width={item.image.mediaDetails.width}
                    height={item.image.mediaDetails.height}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-4xl font-medium text-white/30 tracking-widest"></span>
                )}
              </div>

              <div className="p-6 flex flex-col gap-2">
                <p className="text-xl font-medium text-main">{item.title}</p>
                <span className="text-sm text-secondary">{item.role}</span>
                <p className="text-sm text-text/80 leading-relaxed mt-1">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Wrapper>
    </section>
  );
}
