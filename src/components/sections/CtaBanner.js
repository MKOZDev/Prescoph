// src/components/sections/CtaBanner.js

import Link from "next/link";
import Button from "@/components/ui/Button";
import Wrapper from "./layout/Wrapper";

export default function CtaBanner({
  eyebrow,
  title,
  description,
  cta1Label,
  cta1Url,
  cta2Label,
  cta2Url,
}) {
  return (
    <section className="mb-16 max-sm:mb-10">
      <Wrapper>
        <div className="rounded-2xl bg-main py-8 px-8 relative overflow-hidden max-sm:py-6 max-sm:px-6">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(60% 80% at 100% 0%, rgba(96, 165, 250, 0.16), transparent 60%)",
            }}
          ></div>
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-8 max-sm:gap-4">
            <div className="flex flex-col gap-3 flex-1">
              <div className="flex items-center gap-2">
                <span className="w-6 h-px bg-secondary"></span>
                <h3 className="text-xs font-medium tracking-widest uppercase">
                  {eyebrow}
                </h3>
              </div>
              {title && (
                <h2 className="text-white !text-4xl max-sm:!text-2xl font-semibold leading-snug ">
                  {title}
                </h2>
              )}
              {description && (
                <p className="text-sm text-white leading-relaxed max-w-lg">
                  {description}
                </p>
              )}
            </div>

            <div className="flex items-center gap-4 shrink-0 flex-wrap">
              {cta1Label && cta1Url && (
                <Link
                  href={cta1Url}
                  className="text-sm font-medium text-white hover:text-white transition-colors flex items-center gap-1.5 group"
                >
                  {cta1Label}
                  <span className="group-hover:translate-x-[2px] transition-transform inline-block">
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
              {cta2Label && cta2Url && (
                <Button
                  label={cta2Label}
                  href={cta2Url}
                  variant="secondary-white"
                />
              )}
            </div>
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
