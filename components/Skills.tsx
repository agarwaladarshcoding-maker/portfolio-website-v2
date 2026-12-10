import { motion } from "framer-motion";
import React from "react";
import { SkillGroup } from "../typings";

type Props = { groups: SkillGroup[] };

export default function Skills({ groups }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="flex flex-col justify-center min-h-screen max-w-7xl mx-auto px-6 md:px-10 pt-24 pb-24"
    >
      <h3 className="text-center uppercase tracking-[20px] text-gray-400 text-xl md:text-2xl">
        Skills
      </h3>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 pt-10">
        {groups.map((group) => (
          <div
            key={group.title}
            className="rounded-2xl bg-nightCard border border-white/5 p-5"
          >
            <h4 className="font-semibold text-lightGreen pb-3">{group.title}</h4>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill._id}
                  className="flex items-center gap-2 rounded-full bg-night px-3 py-1.5 text-sm"
                >
                  {!skill.image.startsWith("data:") && (<img
                    className="h-5 w-5 rounded-sm bg-gray-100 p-0.5 object-contain"
                    src={skill.image}
                    alt=""
                  />)}
                  {skill.title}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
