import { motion } from "framer-motion";
import React from "react";
import { PageInfo } from "../typings";

type Props = { pageInfo: PageInfo };

export default function About({ pageInfo }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="flex flex-col min-h-screen max-w-7xl mx-auto px-6 md:px-10 pt-24 pb-24"
    >
      <h3 className="text-center uppercase tracking-[20px] text-gray-400 text-xl md:text-2xl">
        About
      </h3>

      <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 pt-8">
        <img
          className="flex-shrink-0 w-48 h-48 rounded-full object-cover md:rounded-lg md:w-72 md:h-[400px] xl:w-[400px] xl:h-[500px]"
          src={pageInfo.profilePic}
          alt={pageInfo.name}
        />
        <div className="space-y-4 max-w-2xl">
          <h4 className="text-xl md:text-3xl font-semibold text-center md:text-left">
            Here is a{" "}
            <span className="underline decoration-lightGreen/50">little</span>{" "}
            background
          </h4>
          {pageInfo.backgroundInformation.map((paragraph) => (
            <p key={paragraph} className="text-sm md:text-lg">
              {paragraph}
            </p>
          ))}
          <ul className="flex flex-wrap gap-2 pt-2">
            {pageInfo.highlights.map((item) => (
              <li
                key={item}
                className="rounded-full border border-darkGreen px-3 py-1 text-xs md:text-sm text-lightGreen"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
