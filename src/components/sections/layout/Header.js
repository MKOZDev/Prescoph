"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
  HelpCircle,
  MessageCircle,
  FileText,
  Shield,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import Button from "@/components/ui/Button";

const submenuIcons = {
  "how-can-we-help": HelpCircle,
  contact: MessageCircle,
  faq: FileText,
  "privacy-consumer-rights": Shield,
  "work-with-us": ArrowRight,
  "portfolio-acquisition": FileText,
  "compliance-data-security": Shield,
  "contact-acquisitions-team": MessageCircle,
};

function getSlug(url) {
  const parts = url.replace(/\/$/, "").split("/");
  return parts[parts.length - 1];
}

function wpUrlToPath(url) {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

export default function Header({ menuItems, logo }) {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  const items = menuItems.map((item) => ({
    ...item,
    url: wpUrlToPath(item.url),
    children: item.children?.map((child) => ({
      ...child,
      url: wpUrlToPath(child.url),
    })),
  }));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1200) closeMobile();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function closeMobile() {
    setMobileOpen(false);
    setMobileExpanded(null);
  }

  function handleDropdownKeyDown(e, itemId) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpenDropdown(openDropdown === itemId ? null : itemId);
    }
    if (e.key === "Escape") {
      setOpenDropdown(null);
    }
  }

  return (
    <>
      <header
        className="sticky top-0 z-50 transition-[border-color,background] duration-200"
        style={{
          background: scrolled
            ? "rgba(255,255,255,0.92)"
            : "rgba(255,255,255,0.78)",
          backdropFilter: "saturate(180%) blur(14px)",
          WebkitBackdropFilter: "saturate(180%) blur(14px)",
          borderBottom: `1px solid ${scrolled ? "#eef1f6" : "transparent"}`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              href="/"
              className="flex items-center shrink-0"
              aria-label="Presco Philippines - strona główna"
            >
              {logo ? (
                <Image
                  src={logo.sourceUrl}
                  alt={logo.altText || "Presco Philippines"}
                  width={logo.mediaDetails.width}
                  height={logo.mediaDetails.height}
                  className="h-10 w-auto"
                  unoptimized
                />
              ) : (
                <span className="font-semibold text-[#001c71] text-lg">
                  Presco<span className="text-[#4a90d9]">.</span>
                </span>
              )}
            </Link>

            <nav
              ref={navRef}
              className="hidden xl:flex items-center gap-1"
              aria-label="Main navigation"
            >
              {items.map((item) => {
                const hasChildren = item.children?.length > 0;
                const isOpen = openDropdown === item.id;
                const dropdownId = `dropdown-${item.id}`;

                const acf = item.connectedNode?.node?.megaMenu;
                const meta = acf?.megamenueyebrow
                  ? {
                      eyebrow: acf.megamenueyebrow,
                      title: item.label,
                      description: acf.megamenudescription,
                    }
                  : null;

                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => hasChildren && setOpenDropdown(item.id)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    {hasChildren ? (
                      <button
                        aria-expanded={isOpen}
                        aria-controls={dropdownId}
                        aria-haspopup="true"
                        onKeyDown={(e) => handleDropdownKeyDown(e, item.id)}
                        className={`flex items-center gap-1 cursor-pointer px-4 py-2 text-sm font-medium transition-colors duration-150 rounded-md ${
                          isOpen
                            ? "text-[#001c71]"
                            : "text-[#1a2b4a] hover:text-[#001c71]"
                        }`}
                      >
                        {item.label}
                        <ChevronDown
                          size={14}
                          aria-hidden="true"
                          style={{
                            transform: isOpen
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                            transition: "transform 0.2s",
                          }}
                        />
                      </button>
                    ) : (
                      <Link
                        href={item.url}
                        className="px-4 py-2 text-sm font-medium text-[#1a2b4a] hover:text-[#001c71] transition-colors duration-150 rounded-md"
                      >
                        {item.label}
                      </Link>
                    )}

                    {hasChildren && (
                      <div
                        id={dropdownId}
                        role="region"
                        aria-label={`${item.label} submenu`}
                        className="absolute top-full left-1/2 pt-3"
                        style={{
                          width: "min(720px, 96vw)",
                          opacity: isOpen ? 1 : 0,
                          transform: isOpen
                            ? "translateX(-50%) translateY(0px)"
                            : "translateX(-50%) translateY(-6px)",
                          pointerEvents: isOpen ? "auto" : "none",
                          transition: "opacity 0.2s ease, transform 0.2s ease",
                        }}
                      >
                        <div
                          className="rounded-xl overflow-hidden grid bg-[#0a1838] shadow-[0_30px_80px_-20px_rgba(10,24,56,0.45)]"
                          style={{ gridTemplateColumns: "240px 1fr" }}
                        >
                          {meta && (
                            <div
                              className="flex flex-col gap-3 border-r border-white/[0.06]"
                              style={{
                                padding: "28px 24px",
                                background:
                                  "linear-gradient(180deg, #001459 0%, #0a1838 100%)",
                              }}
                            >
                              <span className="text-xs font-semibold tracking-widest uppercase flex items-center gap-2 text-[#4a90d9]">
                                <span
                                  className="block w-4 h-px bg-[#4a90d9]"
                                  aria-hidden="true"
                                />
                                {meta.eyebrow}
                              </span>
                              <p className="text-xl font-semibold leading-snug text-white">
                                {meta.title}
                              </p>
                              <p className="text-sm leading-relaxed text-white">
                                {meta.description}
                              </p>
                            </div>
                          )}

                          <ul className="p-3.5 grid grid-cols-2 gap-1 list-none m-0">
                            {item.children.map((child) => {
                              const childSlug = getSlug(child.url);
                              const Icon = submenuIcons[childSlug] ?? FileText;

                              return (
                                <li key={child.id} className="h-full">
                                  <Link
                                    href={child.url}
                                    className="h-full flex items-center gap-3 px-3 py-3 rounded-lg group hover:bg-white/[0.07] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                                    onKeyDown={(e) => {
                                      if (e.key === "Escape")
                                        setOpenDropdown(null);
                                    }}
                                  >
                                    <div
                                      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-[#0d2147]"
                                      aria-hidden="true"
                                    >
                                      <Icon
                                        size={15}
                                        className="text-[#4a90d9]"
                                      />
                                    </div>
                                    <span className="text-sm font-medium flex-1 text-white">
                                      {child.label}
                                    </span>
                                    <ArrowRight
                                      size={13}
                                      aria-hidden="true"
                                      className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-[#4a90d9] -rotate-45"
                                    />
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="hidden xl:flex items-center gap-3">
              <Link
                href="/for-individual-customers/how-can-we-help"
                className="flex items-center gap-1.5 text-sm text-[#1a2b4a] hover:text-[#001c71] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001c71] rounded-md px-2 py-1"
              >
                <Shield
                  size={15}
                  className="text-[#4a90d9]"
                  aria-hidden="true"
                />
                Verify communication
              </Link>
              <Button
                label="Talk to acquisitions"
                href="/for-financial-institutions/contact-acquisitions-team"
                variant="primary"
              />
            </div>

            <button
              className="xl:hidden p-2 text-[#1a2b4a] hover:text-[#001c71] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001c71] rounded-md"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Zamknij menu" : "Otwórz menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <span
                style={{
                  display: "block",
                  transition: "transform 0.3s ease, opacity 0.2s ease",
                  transform: mobileOpen ? "rotate(90deg)" : "rotate(0deg)",
                  opacity: mobileOpen ? 0.85 : 1,
                }}
              >
                {mobileOpen ? (
                  <X size={22} aria-hidden="true" />
                ) : (
                  <Menu size={22} aria-hidden="true" />
                )}
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className="fixed inset-0 z-40 xl:hidden"
        style={{ pointerEvents: mobileOpen ? "auto" : "none" }}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-black/30 transition-opacity duration-300"
          style={{ opacity: mobileOpen ? 1 : 0 }}
          onClick={closeMobile}
          aria-hidden="true"
        />

        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu nawigacyjne"
          className="absolute top-0 right-0 h-full w-[320px] bg-white shadow-2xl flex flex-col"
          style={{
            transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
            transition: "transform 0.35s cubic-bezier(0.32, 0.72, 0, 1)",
          }}
        >
          <div className="flex items-center justify-between px-5 h-16 shrink-0 border-b border-[#eef1f6]">
            <span className="font-semibold text-[#001c71]">Menu</span>
            <button
              onClick={closeMobile}
              className="p-1.5 text-[#1a2b4a] hover:text-[#001c71] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001c71] rounded-md"
              aria-label="Zamknij menu"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-1"
          >
            {items.map((item) => {
              const hasChildren = item.children?.length > 0;
              const isExpanded = mobileExpanded === item.id;

              return (
                <div key={item.id}>
                  {hasChildren ? (
                    <>
                      <button
                        aria-expanded={isExpanded}
                        aria-controls={`mobile-submenu-${item.id}`}
                        className="w-full flex items-center justify-between px-3 py-3 text-sm font-medium text-[#1a2b4a] hover:text-[#001c71] hover:bg-[#f8fafc] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001c71]"
                        onClick={() =>
                          setMobileExpanded(isExpanded ? null : item.id)
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Escape") setMobileExpanded(null);
                        }}
                      >
                        {item.label}
                        <ChevronDown
                          size={16}
                          aria-hidden="true"
                          style={{
                            transform: isExpanded
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                            transition: "transform 0.2s",
                          }}
                        />
                      </button>

                      <ul
                        id={`mobile-submenu-${item.id}`}
                        className="overflow-hidden list-none m-0 p-0"
                        style={{
                          maxHeight: isExpanded ? "600px" : "0px",
                          opacity: isExpanded ? 1 : 0,
                          transition:
                            "max-height 0.3s ease, opacity 0.25s ease",
                        }}
                      >
                        <div className="ml-3 mt-1 flex flex-col gap-1 pb-2">
                          {item.children.map((child) => {
                            const childSlug = getSlug(child.url);
                            const Icon = submenuIcons[childSlug] ?? FileText;

                            return (
                              <li key={child.id}>
                                <Link
                                  href={child.url}
                                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#f8fafc] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001c71]"
                                  onClick={closeMobile}
                                >
                                  <div
                                    className="w-7 h-7 rounded-md bg-[#eef1f6] flex items-center justify-center shrink-0"
                                    aria-hidden="true"
                                  >
                                    <Icon
                                      size={13}
                                      className="text-[#4a90d9]"
                                    />
                                  </div>
                                  <span className="text-sm font-medium text-[#1a2b4a]">
                                    {child.label}
                                  </span>
                                </Link>
                              </li>
                            );
                          })}
                        </div>
                      </ul>
                    </>
                  ) : (
                    <Link
                      href={item.url}
                      className="block px-3 py-3 text-sm font-medium text-[#1a2b4a] hover:text-[#001c71] hover:bg-[#f8fafc] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001c71]"
                      onClick={closeMobile}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="shrink-0 px-4 py-5 border-t border-[#eef1f6] flex flex-col gap-3">
            <Link
              href="/for-individual-customers/how-can-we-help"
              className="flex items-center gap-2 px-3 py-2 text-sm text-[#1a2b4a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001c71] rounded-md"
              onClick={closeMobile}
            >
              <Shield size={15} className="text-[#4a90d9]" aria-hidden="true" />
              Verify communication
            </Link>
            <Link
              href="/for-financial-institutions/contact-acquisitions-team"
              className="flex items-center justify-center gap-2 px-5 py-3 bg-[#001c71] text-white text-sm font-medium rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#001c71]"
              onClick={closeMobile}
            >
              Talk to acquisitions
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
