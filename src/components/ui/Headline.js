export default function Headline({
  eyebrow,
  title,
  className = "",
  hero = false,
}) {
  const Tag = hero ? "h1" : "h2";

  return (
    <div className={`mb-8 max-sm:mb-6 ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        <span className="w-6 h-px bg-secondary"></span>
        <h3 className="text-xs font-medium tracking-widest uppercase text-secondary">
          {eyebrow}
        </h3>
      </div>
      <Tag>{title}</Tag>
    </div>
  );
}
