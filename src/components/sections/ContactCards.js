// src/components/sections/ContactCards.js

import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import Button from "@/components/ui/Button";

function ContactCard({
  eyebrow,
  title,
  description,
  email,
  phone,
  cta1Label,
  cta1Url,
  cta2Label,
  cta2Url,
  dark = false,
}) {
  return (
    <div
      className={`flex flex-col gap-6 p-8 rounded-2xl border max-sm:p-6 ${dark ? "bg-main border-white/10" : "bg-white border-text/8"}`}
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="w-6 h-px bg-secondary" />
          <span
            className={`text-xs font-semibold tracking-widest uppercase ${dark ? "text-secondary" : "text-secondary"}`}
          >
            {eyebrow}
          </span>
        </div>
        <h2 className={` ${dark ? "text-white" : "text-main"}`}>{title}</h2>
        <p
          className={`text-md leading-relaxed ${dark ? "text-white" : "text-text"}`}
        >
          {description}
        </p>
      </div>

      <div
        className={`flex flex-col gap-3 p-4 rounded-xl ${dark ? "bg-white/8" : "bg-[#f7f9fc]"}`}
      >
        {email && (
          <div className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${dark ? "bg-white/10" : "bg-white border border-text/10"}`}
            >
              <Mail
                size={14}
                className={dark ? "text-white/70" : "text-secondary"}
                strokeWidth={1.5}
              />
            </div>
            <a
              href={`mailto:${email}`}
              className={`text-sm font-medium ${dark ? "text-white" : "text-main"} hover:text-secondary transition-colors`}
            >
              {email}
            </a>
          </div>
        )}
        {phone && (
          <div className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${dark ? "bg-white/10" : "bg-white border border-text/10"}`}
            >
              <Phone
                size={14}
                className={dark ? "text-white/70" : "text-secondary"}
                strokeWidth={1.5}
              />
            </div>
            <a
              href={`tel:${phone}`}
              className={`text-sm font-medium ${dark ? "text-white" : "text-main"} hover:text-secondary transition-colors`}
            >
              {phone}
            </a>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <Button
          label={cta1Label}
          href={cta1Url}
          variant={dark ? "secondary-white" : "primary"}
        />
        <Button
          label={cta2Label}
          href={cta2Url}
          variant={dark ? "ghost-white" : "ghost"}
        />
      </div>
    </div>
  );
}

export default function ContactCards({ data }) {
  if (!data) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ContactCard
        eyebrow={data.individualeyebrow}
        title={data.individualtitle}
        description={data.individualdescription}
        email={data.individualemail}
        phone={data.individualphone}
        cta1Label={data.individualcta1label}
        cta1Url="/for-individual-customers/contact"
        cta2Label={data.individualcta2label}
        cta2Url="/for-individual-customers/faq"
      />
      <ContactCard
        eyebrow={data.acquisitionseyebrow}
        title={data.acquisitionstitle}
        description={data.acquisitionsdescription}
        email={data.acquisitionsemail}
        phone={data.acquisitionsphone}
        cta1Label={data.acquisitionscta1label}
        cta1Url="/for-financial-institutions/contact-acquisitions-team"
        cta2Label={data.acquisitionscta2label}
        cta2Url="/for-financial-institutions/why-partner-with-us"
        dark
      />
    </div>
  );
}
