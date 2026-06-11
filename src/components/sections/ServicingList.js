import Wrapper from "@/components/sections/layout/Wrapper";
import { iconMap } from "@/lib/icons";
import { FileText } from "lucide-react";

export default function ServicingList({ items }) {
  if (!items?.length) return null;

  return (
    <section className="pb-16 max-sm:pb-10">
      <Wrapper>
        <div className="border border-text/8 rounded-2xl overflow-hidden divide-y divide-text/8">
          {items.map((item) => {
            const Icon = iconMap[item.icon] ?? FileText;
            return (
              <div
                key={item.id}
                className="flex items-start gap-6 px-8 py-7 max-sm:px-5 max-sm:py-5 "
              >
                <span className="text-xs font-regular font-mono text-secondary w-6 shrink-0 mt-1 max-sm:w-2">
                  {item.number}
                </span>
                <div className="w-12 h-12 rounded-xl bg-main flex items-center justify-center shrink-0 max-sm:w-10 max-sm:h-10">
                  <Icon size={22} className="text-white" strokeWidth={1.5} />
                </div>
                <div className="flex flex-col gap-1.5 max-w-3xl">
                  <p className="text-lg font-medium text-main">{item.title}</p>
                  <p className="text-sm text-text/80 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Wrapper>
    </section>
  );
}
