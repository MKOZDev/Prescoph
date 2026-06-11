import Wrapper from "@/components/sections/layout/Wrapper";
import { CheckCircle } from "lucide-react";
import Headline from "../ui/Headline";

export default function CommitmentSection({ commitment, items }) {
  if (!commitment) return null;

  return (
    <section className="pb-16 max-sm:pb-10">
      <Wrapper>
        <div className="rounded-2xl bg-secondary/5 px-8 py-14 max-sm:py-6 max-sm:px-6">
          <div className="grid gap-12 md:grid-cols-2">
            <div className="flex flex-col justify-center">
              <Headline
                eyebrow={commitment.subtitle}
                title={commitment.title}
              ></Headline>
              {commitment.text && (
                <p className="text-text/80 max-w-sm">{commitment.text}</p>
              )}
            </div>

            <div className="flex flex-col gap-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 rounded-xl border border-main/8 bg-white px-5 py-4"
                >
                  <CheckCircle
                    size={22}
                    className="shrink-0 text-secondary"
                    strokeWidth={1.75}
                  />
                  <span className="text-main text-sm font-medium">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
