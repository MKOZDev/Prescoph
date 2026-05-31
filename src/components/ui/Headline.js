export default function Headline({ eyebrow, title, className = "" }) {
  return (
    <div className={`mb-8 max-sm:mb-6 ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        <span className="w-6 h-px bg-secondary"></span>
        <h3 className="text-xs font-medium tracking-widest uppercase text-secondary">
          {eyebrow}
        </h3>
      </div>
      <h2>{title}</h2>
    </div>
  );
}
