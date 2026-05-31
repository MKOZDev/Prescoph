import Headline from "../ui/Headline";

export default function HistoryTimeline({ items, eyebrow, title }) {
  if (!items?.length) return null;

  return (
    <div className="flex flex-col gap-8">
      <Headline eyebrow={eyebrow} title={title} className="max-w-xl" />

      <div className="flex flex-col">
        {items.map((item, index) => (
          <div
            key={item.id}
            className="grid grid-cols-[32px_1fr] sm:grid-cols-[60px_180px_1fr] last:pb-0 gap-x-4 sm:gap-x-6 gap-y-1 items-start border-b border-text/8 last:border-b-0 py-8 first:pt-0"
          >
            <div className="flex flex-col items-center pt-1">
              <div className="w-4 h-4 rounded-full border-3 border-secondary bg-white flex items-center justify-center shrink-0 shadow-[0_0_0_4px_rgba(1,149,247,0.12)]" />
              {index < items.length - 1 && (
                <div className="w-px flex-1 bg-text/10 mt-2 min-h-[40px]" />
              )}
            </div>

            <span className="text-xs font-semibold tracking-widest uppercase text-secondary pt-0.5 sm:col-auto col-start-2">
              {item.eyebrow}
            </span>

            <div className="flex flex-col gap-2 col-start-2 sm:col-start-3">
              <p className="text-xl font-medium text-main">{item.title}</p>
              <p className="text-sm leading-relaxed text-text max-w-lg">
                {item.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
