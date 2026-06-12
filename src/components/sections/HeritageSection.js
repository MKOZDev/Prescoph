import Link from "next/link";
import Headline from "../ui/Headline";
import Wrapper from "./layout/Wrapper";

export default function HeritageSection({ data }) {
  if (!data) return null;
  const { label, heading, badgeYear, badgeText, lead, content, link } = data;
  const paragraphs = content?.split(/\s{2,}/).filter(Boolean) ?? [];

  return (
    <section className="pb-20 max-sm:pb-10">
      <Wrapper>
        <div className="grid gap-12 md:grid-cols-2 max-sm:gap-6">
          <div>
            <Headline
              eyebrow={label}
              title={heading}
              className="max-w-[304px]"
            ></Headline>
            {(badgeYear || badgeText) && (
              <div className="inline-flex items-center gap-4 rounded-xl bg-main px-6 py-4">
                <span className="text-3xl font-medium text-secondary">
                  {badgeYear}
                </span>
                <span className="max-w-[180px] text-sm leading-snug text-white/80">
                  {badgeText}
                </span>
              </div>
            )}
          </div>

          <div>
            {lead && (
              <p className="mb-6 text-xl text-main max-sm:text-lg">{lead}</p>
            )}
            <div className="space-y-4 text-text/80">
              {paragraphs.map((p, i) => (
                <p key={i}>{p.trim()}</p>
              ))}
            </div>
            {link && (
              <Link
                href="/about-us"
                className="mt-8 inline-flex items-center gap-2 font-medium text-secondary transition-all hover:gap-3 max-sm:mt-6"
              >
                {link}
                <span aria-hidden>
                  <svg
                    className="transition-transform duration-200 group-hover:translate-x-[3px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    width="14"
                    height="14"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Link>
            )}
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
