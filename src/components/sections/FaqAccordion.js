"use client";

import { useState, useRef, useEffect } from "react";
import { Plus, Minus } from "lucide-react";

function FaqItem({ item, index, isOpen, onToggle }) {
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setHeight(contentRef.current?.scrollHeight ?? 0);
    } else {
      setHeight(0);
    }
  }, [isOpen]);

  return (
    <div className="border-b border-secondary/15 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center cursor-pointer justify-between px-6 py-5 text-left gap-4"
        aria-expanded={isOpen}
      >
        <span className="text-md font-medium text-main">
          {String(index + 1).padStart(2)}. {item.question}
        </span>
        <div
          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
            isOpen ? "bg-main" : "bg-secondary/15"
          }`}
        >
          {isOpen ? (
            <Minus size={14} className="text-white" />
          ) : (
            <Plus size={14} className="text-main" />
          )}
        </div>
      </button>

      <div
        style={{
          height: `${height}px`,
          overflow: "hidden",
          transition: "height 0.3s ease, opacity 0.25s ease",
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div ref={contentRef}>
          <p className="px-6 pb-5 text-sm leading-relaxed text-text">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FaqAccordion({ items }) {
  const [openId, setOpenId] = useState(null);

  if (!items?.length) return null;

  return (
    <div className="border border-secondary/15 rounded-2xl overflow-hidden">
      {items.map((item, index) => (
        <FaqItem
          key={item.id}
          item={item}
          index={index}
          isOpen={openId === item.id}
          onToggle={() => setOpenId(openId === item.id ? null : item.id)}
        />
      ))}
    </div>
  );
}
