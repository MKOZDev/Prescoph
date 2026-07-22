"use client";
import Link from "next/link";
import Image from "next/image";
import Wrapper from "./Wrapper";

function wpUrlToPath(url) {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

export default function Footer({ menuItems, logo, footerData }) {
  return (
    <footer className="bg-main pt-20 max-sm:pt-10 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 100% 0%, rgba(96, 165, 250, 0.16), transparent 60%)",
        }}
      />
      <Wrapper>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-12">
            <div className="flex flex-col gap-6">
              <Link href="/" className="flex items-center shrink-0 w-fit">
                {footerData?.footerlogo && (
                  <Image
                    src={footerData.footerlogo.node.sourceUrl}
                    alt={
                      footerData.footerlogo.node.altText || "Presco Philippines"
                    }
                    width={footerData.footerlogo.node.mediaDetails.width}
                    height={footerData.footerlogo.node.mediaDetails.height}
                    className="h-10 w-auto"
                  />
                )}
              </Link>

              {footerData?.footerdescription && (
                <p className="text-sm text-white leading-relaxed max-w-xs">
                  {footerData.footerdescription}
                </p>
              )}

              {footerData?.footertagline && (
                <p className="text-xs text-white">{footerData.footertagline}</p>
              )}
            </div>

            <div className="grid grid-cols-3 gap-8 max-[1800px]:grid-cols-4 max-[1000px]:grid-cols-2">
              {menuItems.map((group) => (
                <div key={group.id} className="flex flex-col gap-4">
                  <p className="text-xs font-bold tracking-widest uppercase text-white">
                    {group.label}
                  </p>
                  <ul className="flex flex-col gap-3">
                    {group.children?.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={wpUrlToPath(item.url)}
                          className="text-sm text-white/85 hover:text-white transition-colors duration-150"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {footerData?.footercertificate && (
                <div className="flex flex-col gap-4 absolute right-[3%] top-1/2 -translate-y-1/2 max-[1800px]:static max-[1800px]:translate-0">
                  <Image
                    src={footerData.footercertificate.node.sourceUrl}
                    alt={
                      footerData.footercertificate.node.altText ||
                      "Presco Philippines"
                    }
                    width={footerData.footercertificate.node.mediaDetails.width}
                    height={
                      footerData.footercertificate.node.mediaDetails.height
                    }
                    className="h-auto w-45 max-[1800px]:w-35 max-sm:w-30"
                    unoptimized
                  />
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="flex align-items justify-between border-t gap-4 border-white/20 mt-8 py-8 max-sm:mt-6 max-sm:py-6 max-sm:flex-wrap max-sm:justify-center">
          <p className="text-white text-sm max-sm:text-center content-center">
            © {new Date().getFullYear()} Presco Philippines Corporation. All
            rights reserved.
          </p>
          <Link
            href="https://www.mkozdev.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/made-by.webp"
              alt="MKOZDev"
              width={224}
              height={30}
              className="w-full h-auto"
            />
          </Link>
        </div>
      </Wrapper>
    </footer>
  );
}
