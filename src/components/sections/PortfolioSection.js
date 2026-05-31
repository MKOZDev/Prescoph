import Button from "@/components/ui/Button";
import Wrapper from "./layout/Wrapper";

export default function PortfoliosSection({ data }) {
  if (!data) return null;

  const items = [
    data.portfolioitem1,
    data.portfolioitem2,
    data.portfolioitem3,
    data.portfolioitem4,
    data.portfolioitem5,
  ].filter(Boolean);

  return (
    <section className="bg-main py-16 relative max-sm:py-10">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 100% 0%, rgba(96, 165, 250, 0.16), transparent 60%)",
        }}
        aria-hidden="true"
      />
      <Wrapper>
        <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12">
          <div className="flex flex-col gap-4 shrink-0 lg:w-90">
            <div className="flex items-center gap-2">
              <span className="w-6 h-px bg-secondary" />
              <h3 className="text-xs font-medium tracking-widest uppercase text-secondary">
                {data.portfolioeyebrow}
              </h3>
            </div>
            <h2 className="text-white !text-4xl">{data.portfoliotitle}</h2>
          </div>

          <div className="flex flex-wrap gap-2 flex-1">
            {items.map((item, index) => (
              <span
                key={index}
                className="px-4 py-2 rounded-full border border-white/20 text-sm text-white/80 hover:border-white/40 hover:text-white transition-colors duration-150"
              >
                {item}
              </span>
            ))}
          </div>

          <Button
            label={data.portfolioctalabel}
            href="/for-financial-institutions/portfolio-acquisition"
            variant="secondary-white"
            className="shrink-0"
          />
        </div>
      </Wrapper>
    </section>
  );
}
