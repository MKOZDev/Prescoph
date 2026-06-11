"use client";

import { useEffect, useRef, useState } from "react";
import { FaFacebook, FaLinkedin } from "react-icons/fa";

function MapEmbed({ url }) {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoaded(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="w-full h-full min-h-[400px] rounded-tr-2xl rounded-br-2xl overflow-hidden bg-[#eef1f6]"
    >
      {loaded && (
        <iframe
          src={url}
          width="100%"
          height="100%"
          style={{ border: 0, minHeight: "400px" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
    </div>
  );
}

export default function ContactOffice({ data }) {
  if (!data) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 border border-text/8 rounded-2xl overflow-hidden mb-16 max-sm:mb-10">
      <div className="flex flex-col gap-8 p-8 max-sm:p-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="w-6 h-px bg-secondary" />
            <span className="text-xs font-semibold tracking-widest uppercase text-secondary">
              {data.officeeyebrow}
            </span>
          </div>
          <h2>{data.officetitle}</h2>
          <p className="text-md leading-relaxed text-text whitespace-pre-line">
            {data.officeaddress}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
          {data.officebusinessemail && (
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-text/60">Business email</span>
              <a
                href={`mailto:${data.officebusinessemail}`}
                className="text-sm font-medium text-main hover:text-secondary transition-colors"
              >
                {data.officebusinessemail}
              </a>
            </div>
          )}
          {data.officesupportemail && (
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-text/60">Customer support</span>
              <a
                href={`mailto:${data.officesupportemail}`}
                className="text-sm font-medium text-main hover:text-secondary transition-colors"
              >
                {data.officesupportemail}
              </a>
            </div>
          )}
          {data.officephone && (
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-text/60">Customer hotline</span>
              <a
                href={`tel:${data.officephone}`}
                className="text-sm font-medium text-main hover:text-secondary transition-colors"
              >
                {data.officephone}
              </a>
            </div>
          )}
          {data.officehours && (
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-text/60">Office hours</span>
              <span className="text-sm font-medium text-main">
                {data.officehours}
              </span>
            </div>
          )}
          {data.officecomplaintsemail && (
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-text/60">Complaints email</span>
              <a
                href={`mailto:${data.officecomplaintsemail}`}
                className="text-sm font-medium text-main hover:text-secondary transition-colors"
              >
                {data.officecomplaintsemail}
              </a>
            </div>
          )}
        </div>

        {(data.officefacebook || data.officelinkedin) && (
          <div className="flex items-center gap-3 ">
            {data.officefacebook && (
              <a
                href={data.officefacebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-text/10 flex items-center justify-center hover:border-secondary hover:text-secondary text-text transition-colors"
              >
                <FaFacebook
                  className="hover:text-secondary cursor-pointer transition"
                  size={24}
                />
              </a>
            )}
            {data.officelinkedin && (
              <a
                href={data.officelinkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-text/10 flex items-center justify-center hover:border-secondary hover:text-secondary text-text transition-colors"
              >
                <FaLinkedin
                  className="hover:text-secondary cursor-pointer transition"
                  size={24}
                />
              </a>
            )}
          </div>
        )}
      </div>

      {data.officemapurl && (
        <div className="min-h-[400px]">
          <MapEmbed url={data.officemapurl} />
        </div>
      )}
    </div>
  );
}
