"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("presco-cookie-consent");
    if (!consent) {
      setTimeout(() => setVisible(true), 400);
    }
  }, []);

  function close(value) {
    localStorage.setItem("presco-cookie-consent", value);
    setClosing(true);
    setTimeout(() => setVisible(false), 400);
  }

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 bg-main border-t border-white/8"
      style={{
        transform: closing ? "translateY(100%)" : "translateY(0)",
        opacity: closing ? 0 : 1,
        transition: "transform 0.4s ease, opacity 0.4s ease",
        animation: closing ? "none" : "slideUp 0.4s ease forwards",
      }}
    >
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
      <div className="max-w-7xl mx-auto max-xl:px-4 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <p className="text-xs text-white leading-relaxed flex-1">
          We use cookies to improve your browsing experience, analyze site
          traffic, and personalize content. By accepting, you consent to our use
          of cookies as described in our{" "}
          <Link
            href="/privacy-notice"
            className="text-secondary underline underline-offset-2 hover:text-white transition-colors"
          >
            Privacy Notice
          </Link>
          .
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => close("rejected")}
            className="group inline-flex cursor-pointer items-center justify-center gap-2 px-6 py-3 text-sm font-medium rounded-full transition-all duration-200 max-sm:text-xs bg-transparent text-white border border-white/30 hover:border-white/70"
          >
            Reject
          </button>
          <button
            onClick={() => close("accepted")}
            className="group inline-flex cursor-pointer items-center justify-center gap-2 px-6 py-3 text-sm font-medium rounded-full transition-all duration-200 max-sm:text-xs bg-white text-text hover:-translate-y-px hover:shadow-md"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
