import {
  Globe,
  Users,
  Shield,
  MessageCircle,
  RefreshCw,
  Link2,
  Lock,
  Scale,
  Loader,
  CheckCircle,
  FileText,
  Handshake,
  BarChart2,
} from "lucide-react";

const iconMap = {
  globe: Globe,
  users: Users,
  shield: Shield,
  message: MessageCircle,
  refresh: RefreshCw,
  link: Link2,
  lock: Lock,
  scale: Scale,
  loader: Loader,
  check: CheckCircle,
  file: FileText,
  handshake: Handshake,
  chart: BarChart2,
};

export default function FeatureGrid({ items, cols = 3, variant = "light" }) {
  if (!items?.length) return null;

  const colClass =
    {
      2: "sm:grid-cols-2",
      3: "sm:grid-cols-2 lg:grid-cols-3",
      4: "sm:grid-cols-2 lg:grid-cols-4",
      5: "sm:grid-cols-2 lg:grid-cols-5",
    }[cols] ?? "sm:grid-cols-2 lg:grid-cols-3";

  const isDark = variant === "dark";
  const isSteps = variant === "steps";

  if (isDark) {
    return (
      <div className={`grid grid-cols-1 gap-4 ${colClass}`}>
        {items.map((item, index) => {
          const Icon = iconMap[item.icon] ?? Globe;
          return (
            <div
              key={item.id ?? index}
              className="flex flex-col gap-4 p-8 rounded-2xl border border-text/8 transition duration-150 hover:bg-[#f9f9f9] bg-white"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-main">
                <Icon size={18} className="text-white" strokeWidth={1.5} />
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-md font-medium text-main">{item.title}</p>
                <p className="text-sm leading-relaxed text-text">{item.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    );
  }
  if (variant === "steps") {
    return (
      <div className={`grid grid-cols-1 gap-4 ${colClass}`}>
        {items.map((item, index) => {
          const Icon = iconMap[item.icon] ?? Globe;
          return (
            <div
              key={item.id ?? index}
              className="flex bg-white flex-col gap-4 p-8 rounded-2xl border border-text/8 transition duration-150 hover:bg-[#f9f9f9] hover:border-main"
            >
              <span className="text-xs font-regular text-secondary font-mono tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-main">
                <Icon size={18} className="text-white" strokeWidth={1.5} />
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-md font-medium text-main">{item.title}</p>
                <p className="text-sm leading-relaxed text-text">{item.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    );
  }
  return (
    <div
      className={`grid grid-cols-1 gap-[1px] ${colClass} bg-text/5 border border-text/5 rounded-2xl overflow-hidden`}
    >
      {items.map((item, index) => {
        const Icon = iconMap[item.icon] ?? Globe;
        return (
          <div
            key={item.id ?? index}
            className="flex bg-white flex-col gap-4 p-8 transition duration-150 hover:bg-[#f9f9f9]"
          >
            <div className="w-10 h-10 rounded-xl bg-[#f0f5ff] flex items-center justify-center shrink-0">
              <Icon size={18} className="text-secondary" strokeWidth={1.5} />
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-md font-medium text-main">{item.title}</p>
              <p className="text-sm leading-relaxed text-text">{item.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
