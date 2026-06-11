// src/components/sections/PrivacyRightsList.js

import {
  Scale,
  Lock,
  MessageCircle,
  Shield,
  FileText,
  Users,
} from "lucide-react";

const iconMap = {
  scale: Scale,
  lock: Lock,
  message: MessageCircle,
  shield: Shield,
  file: FileText,
  users: Users,
};

export default function PrivacyRightsList({ items }) {
  if (!items?.length) return null;

  return (
    <div className="flex gap-12 items-start max-lg:flex-col-reverse">
      <aside className="lg:sticky flex-col gap-4 w-64 shrink-0 top-24">
        <div className="bg-main rounded-2xl p-6 flex flex-col gap-3">
          <h3 className="flex items-center gap-2 !text-white text-xs uppercase">
            <span className="h-px w-4 bg-white" />
            Data Protection Officer
          </h3>
          <p className="text-sm text-white leading-relaxed">
            For privacy concerns or data subject requests.
          </p>

          <a
            href="mailto:dpo@prescoph.com"
            className="text-sm font-bold text-white hover:underline inline-flex items-center gap-1"
          >
            dpo@prescoph.com
            <span aria-hidden>↗</span>
          </a>
        </div>
      </aside>

      <div className="flex flex-col flex-1">
        {items.map((item) => {
          const Icon = iconMap[item.icon] ?? Shield;

          return (
            <div
              key={item.id}
              className="flex flex-col gap-4 py-10 border-b border-[#eef1f6] first:pt-0 last:pb-0 last:border-b-0"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary/15 flex items-center justify-center shrink-0">
                  <Icon
                    size={18}
                    className="text-secondary"
                    strokeWidth={1.5}
                  />
                </div>
                <p className="text-4xl font-medium text-text max-sm:text-2xl">
                  {item.title}
                </p>
              </div>
              <div className="h-px bg-text/20" />
              <p className="text-xl leading-relaxed text-text max-w-2xl max-sm:text-base">
                {item.text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
