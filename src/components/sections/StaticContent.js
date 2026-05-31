// src/components/sections/StaticContent.js

export default function StaticContent({ content }) {
  if (!content) return null;

  return (
    <div
      className="flex flex-col gap-6 prose prose-sm max-w-3xl text-text
        prose-headings:text-main prose-headings:font-semibold
        prose-a:text-secondary prose-a:no-underline hover:prose-a:underline
        prose-li:text-text prose-p:leading-relaxed [&_p]:text-base [&_p]:text-text [&_p]:leading-relaxed"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
