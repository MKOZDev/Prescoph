import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Headline from "@/components/ui/Headline";
import Wrapper from "./layout/Wrapper";

export default function BusinessPartners({
  eyebrow,
  title,
  description,
  items = [],
  columns = 4, // 2 | 3 | 4
  placeholderLabel = "LOGO",
}) {
  const colsClass =
    columns === 2
      ? "grid-cols-2"
      : columns === 3
        ? "grid-cols-2 sm:grid-cols-3"
        : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4";

  return (
    <section className="mb-16 max-sm:mb-10">
      <Wrapper>
        {(eyebrow || title || description) && (
          <Headline eyebrow={eyebrow} title={title}>
            {description}
          </Headline>
        )}

        <div className={` grid gap-5 ${colsClass}`}>
          {items.map((item) => (
            <a
              key={item.id}
              href={item.link || "#"}
              target={item.link ? "_blank" : undefined}
              rel={item.link ? "noopener noreferrer" : undefined}
              className="group block rounded-2xl border border-slate-200 bg-white p-4 transition duration-150 hover:bg-[#f9f9f9] hover:border-main"
            >
              <div className="relative flex aspect-[4/3] items-center justify-center rounded-xl bg-slate-50">
                <ArrowUpRight
                  className="absolute top-3 right-3 hidden h-4 w-4 text-slate-400 transition-colors group-hover:text-secondary sm:block"
                  strokeWidth={2}
                />
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    width={236}
                    height={92}
                  />
                ) : (
                  <span className="text-sm font-medium text-slate-300">
                    {placeholderLabel}
                  </span>
                )}
              </div>

              <div className="mt-4">
                <p className="text-sm font-semibold text-text">{item.title}</p>
                {item.subtitle ? (
                  <p className="text-sm text-slate-500">{item.subtitle}</p>
                ) : null}
              </div>
            </a>
          ))}
        </div>
      </Wrapper>
    </section>
  );
}
