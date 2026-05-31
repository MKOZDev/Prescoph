"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Wrapper from "./layout/Wrapper";
import Button from "../ui/Button";
import HeroBg from "../ui/HeroBg";

export function formatTitle(title) {
  const words = title.split(" ");
  const regular = words.slice(0, -2).join(" ");
  const italic = words.slice(-2).join(" ");

  return (
    <>
      {regular} <em>{italic}</em>
    </>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut", delay },
  }),
};

export default function HeroSection({ hero, trustBar, image }) {
  return (
    <section className="pt-45 py-30 relative max-sm:py-10">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <HeroBg />
      </div>
      <Wrapper className="flex flex-col gap-8 relative">
        {image && (
          <motion.div
            className="max-w-[460px] mx-auto max-sm:hidden"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
          >
            <Image
              className="w-auto max-h-full"
              src={image.sourceUrl}
              alt={image.altText}
              width={image.mediaDetails.width}
              height={image.mediaDetails.height}
            />
          </motion.div>
        )}

        <motion.h1
          className="max-w-2xl mx-auto text-center"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0.1}
        >
          {formatTitle(hero.herotitle)}
        </motion.h1>

        <motion.p
          className="text-xl text-text text-center max-w-2xl mx-auto max-sm:text-base"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0.2}
        >
          {hero.herodescription}
        </motion.p>

        <motion.div
          className="flex items-center flex-wrap justify-center gap-4"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0.3}
        >
          <Button
            label={hero.herocta1label}
            href="/for-individual-customers/how-can-we-help"
            variant="primary"
          />
          <Button
            label={hero.herocta2label}
            href="/for-financial-institutions/work-with-us"
            variant="secondary"
          />
        </motion.div>

        <motion.div
          className="flex items-center justify-center flex-wrap gap-6 mt-10 pt-10 border-t border-[#eef1f6] max-w-[880px] mx-auto max-sm:mt-0 max-sm:pt-5"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0.4}
        >
          {trustBar.map((item) => (
            <div className="flex items-center gap-2" key={item.id}>
              <div className="w-[26px] h-[26px] rounded bg-secondary/10 flex items-center justify-center">
                {item.featuredImage?.node && (
                  <Image
                    src={item.featuredImage.node.sourceUrl}
                    alt={item.featuredImage.node.altText || item.title}
                    width={item.featuredImage.node.mediaDetails.width}
                    height={item.featuredImage.node.mediaDetails.height}
                  />
                )}
              </div>
              <span className="text-text/80 text-sm">{item.title}</span>
            </div>
          ))}
        </motion.div>
      </Wrapper>
    </section>
  );
}
