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
    <div className="flex flex-col">
      {items.map((item) => {
        const Icon = iconMap[item.icon] ?? Shield;

        return (
          <div
            key={item.id}
            className="flex flex-col gap-4 py-10 border-b border-[#eef1f6] first:pt-0 last:pb-0 last:border-b-0"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary/15 flex items-center justify-center shrink-0">
                <Icon size={18} className="text-secondary" strokeWidth={1.5} />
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
  );
}
