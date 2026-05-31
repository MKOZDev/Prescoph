import Link from "next/link";

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="pb-4">
      <ol className="flex items-center gap-2 text-sm text-text">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="flex items-center gap-2 max-sm:text-xs">
              {isLast ? (
                <span className="font-medium text-main">{item.label}</span>
              ) : (
                <>
                  <p className="hover:text-main transition-colors">
                    {item.label}
                  </p>
                  <span className="text-secondary">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
