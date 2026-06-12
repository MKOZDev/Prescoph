"use client";

import { motion } from "framer-motion";
import Wrapper from "./Wrapper";
import Headline from "../../ui/Headline";
import Breadcrumbs from "../../ui/Breadcrumbs";
import { getBreadcrumbs } from "@/lib/breadcrumbs";

const fadeLeft = {
  hidden: { opacity: 0, x: -20 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut", delay },
  }),
};

export default function PageHero({ eyebrow, title, description, pathname }) {
  const breadcrumbs = pathname ? getBreadcrumbs(pathname) : [];

  return (
    <section
      className="py-16 mb-16 relative overflow-hidden border-b border-text/5 max-sm:py-10 max-sm:mb-10"
      style={{
        background: "linear-gradient(180deg, #e8f0ff 0%, #ffffff 100%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(96, 165, 250, 0.1), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <Wrapper>
        {breadcrumbs.length > 0 && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeLeft}
            custom={0}
          >
            <Breadcrumbs items={breadcrumbs} />
          </motion.div>
        )}
        <div className="max-w-2xl mt-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeLeft}
            custom={0.1}
          >
            <Headline hero eyebrow={eyebrow} title={title} />
          </motion.div>
          {description && (
            <motion.div
              className="text-base leading-relaxed text-text [&_p]:mb-4 [&_p:last-child]:mb-0"
              initial="hidden"
              animate="visible"
              variants={fadeLeft}
              custom={0.2}
              dangerouslySetInnerHTML={{ __html: description }}
            />
          )}
        </div>
      </Wrapper>
    </section>
  );
}
