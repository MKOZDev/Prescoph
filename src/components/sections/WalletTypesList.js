import { ArrowUpRight } from "lucide-react";
import Headline from "../ui/Headline";

export default function WalletTypesList({ items, eyebrow, title }) {
  if (!items?.length) return null;

  return (
    <div className="flex flex-col">
      <Headline eyebrow={eyebrow} title={title} className="max-w-xl" />

      <div className="border border-text/15 rounded-2xl overflow-hidden">
        {items.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-[60px_1fr_1fr_40px] max-sm:grid-cols-[20px_1fr] items-center gap-4 px-6 py-5 border-b border-text/15 last:border-b-0 hover:bg-secondary/3 transition-colors duration-150"
          >
            <span className="text-sm font-regular text-secondary font-mono tabular-nums">
              {item.number}
            </span>
            <span className="text-sm font-medium text-main">{item.title}</span>
            <span className="text-sm text-text max-sm:hidden">
              {item.description}
            </span>
            <ArrowUpRight
              size={16}
              className="text-text justify-self-end max-sm:hidden"
            />
            <p className="text-sm text-text col-span-2 sm:hidden">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
