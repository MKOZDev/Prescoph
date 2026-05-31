import Button from "@/components/ui/Button";
import { Shield, Layers } from "lucide-react";
import Headline from "../ui/Headline";
import Wrapper from "./layout/Wrapper";

const statIcons = {
  card1: Shield,
  card2: Layers,
};

export default function WhereDoYouFit({ data }) {
  if (!data) return null;

  const cards = [
    {
      key: "card1",
      eyebrow: data.card1eyebrow,
      title: data.card1title,
      description: data.card1description,
      stat: data.card1stat,
      statLabel: data.card1statlabel,
      cta1Label: data.card1cta1label,
      cta1Url: "/for-individual-customers/how-can-we-help",
      cta2Label: data.card1cta2label,
      cta2Url: "/for-individual-customers/faq",
      dark: true,
    },
    {
      key: "card2",
      eyebrow: data.card2eyebrow,
      title: data.card2title,
      description: data.card2description,
      stat: data.card2stat,
      statLabel: data.card2statlabel,
      cta1Label: data.card2cta1label,
      cta1Url: "/for-financial-institutions/work-with-us",
      cta2Label: data.card2cta2label,
      cta2Url: "/for-financial-institutions/contact-acquisitions-team",
      dark: false,
    },
  ];

  return (
    <section className="py-20 max-sm:py-10">
      <Wrapper>
        <Headline
          eyebrow={data.sectiontitle}
          title={data.sectionsubtitle}
          className="max-w-[720px]"
        ></Headline>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {cards.map((card) => {
            const Icon = statIcons[card.key];

            return (
              <div
                key={card.key}
                className={`rounded-2xl p-8 flex flex-col gap-6 max-sm:p-5 ${
                  card.dark
                    ? "bg-main text-white"
                    : "bg-white border border-[#eef1f6] text-[#0a1838]"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-6 h-px bg-secondary" />
                  <h3 className="text-xs font-medium tracking-widest uppercase text-secondary">
                    {card.eyebrow}
                  </h3>
                </div>

                <div className="flex flex-col gap-3">
                  <p
                    className={`text-2xl font-semibold leading-snug ${
                      card.dark ? "text-white" : "text-text"
                    }`}
                  >
                    {card.title}
                  </p>
                  <p
                    className={`text-sm leading-relaxed ${
                      card.dark ? "text-white" : "text-text"
                    }`}
                  >
                    {card.description}
                  </p>
                </div>

                <div
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl ${
                    card.dark ? "bg-white/[0.07]" : "bg-secondary/4"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                      card.dark ? "bg-secondary/40" : "bg-white"
                    }`}
                  >
                    <Icon
                      size={24}
                      className={`${card.dark ? "text-white" : "text-secondary"}`}
                    />
                  </div>
                  <div className="flex flex-col">
                    <span
                      className={`text-xs ${
                        card.dark ? "text-white" : "text-text"
                      }`}
                    >
                      {card.stat}
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        card.dark ? "text-white" : "text-text"
                      }`}
                    >
                      {card.statLabel}
                    </span>
                  </div>
                </div>

                <div className="flex items-center flex-wrap gap-3 mt-auto">
                  <Button
                    label={card.cta1Label}
                    href={card.cta1Url}
                    variant={card.dark ? "secondary-white" : "primary"}
                  />
                  <Button
                    label={card.cta2Label}
                    href={card.cta2Url}
                    variant={card.dark ? "ghost-white" : "ghost"}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Wrapper>
    </section>
  );
}
