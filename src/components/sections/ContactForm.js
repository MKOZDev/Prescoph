"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, ShieldCheck } from "lucide-react";
import Link from "next/link";

function InputField({ label, name, type = "text", placeholder, required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-main">
        {label}
        {required && <span className="text-secondary ml-0.5">*</span>}
      </label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="px-4 py-3 rounded-xl border border-text/15 text-sm text-main placeholder:text-text focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary transition-colors bg-white"
      />
    </div>
  );
}

function TextareaField({ label, name, placeholder, required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-main">
        {label}
        {required && <span className="text-secondary ml-0.5">*</span>}
      </label>
      <textarea
        name={name}
        placeholder={placeholder}
        required={required}
        rows={5}
        className="px-4 py-3 rounded-xl border border-text/15 text-sm text-main placeholder:text-text focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary transition-colors resize-none bg-white"
      />
    </div>
  );
}

export default function ContactForm({
  formType = "individual",
  contactData,
  portfolioTypes = [],
}) {
  const [status, setStatus] = useState("idle");
  const [consent, setConsent] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!consent) return;

    setStatus("loading");
    const formData = new FormData(e.target);
    const fields = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType, ...fields }),
      });

      const data = await res.json();
      setStatus(data.success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  const isIndividual = formType === "individual";
  const isGeneral = formType === "general";

  const contactItems =
    isIndividual || isGeneral
      ? [
          {
            icon: Mail,
            label: "Customer support email",
            value: contactData?.contactemail,
          },
          {
            icon: Phone,
            label: "Customer hotline",
            value: contactData?.contactphone,
          },
          {
            icon: MapPin,
            label: "Office address",
            value: contactData?.contactaddress,
          },
          {
            icon: Clock,
            label: "Office hours",
            value: contactData?.contacthours,
          },
        ]
      : [
          {
            icon: Mail,
            label: "Customer support email",
            value: contactData?.contactemail,
          },
          {
            icon: Phone,
            label: "Customer hotline",
            value: contactData?.contactphone,
          },
          {
            icon: MapPin,
            label: "Office address",
            value: contactData?.contactaddress,
          },
          {
            icon: Clock,
            label: "Office hours",
            value: contactData?.contacthours,
          },
          {
            icon: Mail,
            label: "Acquisitions email",
            value: contactData?.acquisitionsemail,
          },
          {
            icon: Phone,
            label: "Business inquiry contact",
            value: contactData?.businesscontact,
          },
        ];

  return (
    <div
      className={`grid grid-cols-1 gap-6 ${!isGeneral ? "lg:grid-cols-[1fr_380px]" : ""}`}
    >
      <div className="bg-white border border-text/15 rounded-2xl p-8 max-sm:p-5">
        {!isGeneral && (
          <div className="flex flex-col gap-1 mb-6">
            <h2>{contactData?.formtitle}</h2>
            <p className="text-sm text-text mt-2">
              {contactData?.formdescription}
            </p>
          </div>
        )}

        {status === "success" ? (
          <div className="flex flex-col gap-3 items-center justify-center py-16 text-center">
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
              <ShieldCheck size={24} className="text-green-500" />
            </div>
            <h3 className="text-base font-semibold text-main">
              Message sent successfully
            </h3>
            <p className="text-sm text-text">
              We&apos;ll get back to you within 2 business days.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {isGeneral ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Full name"
                    name="fullName"
                    placeholder="Your full name"
                    required
                  />
                  <InputField
                    label="Email address"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    required
                  />
                </div>
                <InputField
                  label="Subject"
                  name="subject"
                  placeholder="What is your enquiry about?"
                  required
                />
              </>
            ) : isIndividual ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Full name"
                    name="fullName"
                    placeholder="Your full name"
                    required
                  />
                  <InputField
                    label="Mobile number"
                    name="mobile"
                    placeholder="+63 9XX XXX XXXX"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Email address"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    required
                  />
                  <InputField
                    label="Account reference number"
                    name="accountRef"
                    placeholder="e.g. PR-2024-000000"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Institution / Company"
                    name="institution"
                    placeholder="Company name"
                    required
                  />
                  <InputField
                    label="Contact person"
                    name="contactPerson"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Email address"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    required
                  />
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-main">
                      Portfolio type
                      <span className="text-secondary ml-0.5">*</span>
                    </label>
                    <select
                      name="portfolioType"
                      required
                      defaultValue=""
                      className="px-4 py-3 rounded-xl border border-text/15 text-sm text-main focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary transition-colors bg-white"
                    >
                      <option value="" disabled>
                        Select portfolio type...
                      </option>
                      {portfolioTypes.map((type) => (
                        <option key={type.id} value={type.title}>
                          {type.title}
                        </option>
                      ))}
                      <option value="Mixed / other">Mixed / other</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <TextareaField
              label="Message"
              name="message"
              placeholder="How can we help? Please share any relevant details."
              required
            />

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="consent"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded border-text/15 accent-main shrink-0"
              />
              <label
                htmlFor="consent"
                className="text-sm text-text leading-relaxed"
              >
                I consent to Presco Philippines processing the data above for
                the purpose of responding to my inquiry, in line with the{" "}
                <Link
                  href="/privacy-notice"
                  className="text-secondary hover:underline"
                >
                  Privacy Notice
                </Link>
                .
              </label>
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              <button
                type="submit"
                disabled={!consent || status === "loading"}
                className="inline-flex items-center cursor-pointer gap-2 px-6 py-3 bg-main text-white text-sm font-medium rounded-full hover:-translate-y-px hover:shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                {status === "loading" ? "Sending..." : "Send message"}
                {status !== "loading" && (
                  <span>
                    <svg
                      className="transition-transform duration-200 group-hover:translate-x-[3px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      width="14"
                      height="14"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                )}
              </button>
              {contactData?.formresponsetime && (
                <span className="text-xs text-text">
                  {contactData.formresponsetime}
                </span>
              )}
            </div>

            {status === "error" && (
              <p className="text-sm text-red-500">
                Something went wrong. Please try again or contact us directly.
              </p>
            )}
          </form>
        )}
      </div>

      {!isGeneral && (
        <div className="flex flex-col gap-4">
          <div className="bg-[#f7f9fc] border border-text/5 rounded-2xl p-6 flex flex-col gap-5">
            {contactData?.contactdetailstitle && (
              <span className="text-xs font-semibold tracking-widest uppercase text-text">
                {contactData.contactdetailstitle}
              </span>
            )}
            {contactItems.map((item, index) => {
              const Icon = item.icon;
              if (!item.value) return null;
              return (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white border border-text/15 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon
                      size={15}
                      className="text-secondary"
                      strokeWidth={1.5}
                    />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs text-text">{item.label}</span>
                    <span className="text-sm font-medium text-main">
                      {item.value}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {contactData?.contactsecuritynote && (
            <div className="bg-[#f7f9fc] border border-secondary/30 rounded-xl p-4 flex items-start gap-3">
              <ShieldCheck
                size={16}
                className="text-secondary shrink-0 mt-0.5"
                strokeWidth={1.5}
              />
              <p className="text-xs text-text leading-relaxed">
                {contactData.contactsecuritynote}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
