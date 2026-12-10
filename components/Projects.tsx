import { motion } from "framer-motion";
import React from "react";
import { Project } from "../typings";

type Props = { projects: Project[] };

export default function Projects({ projects }: Props) {
  return (
    <div className="min-h-screen max-w-7xl mx-auto px-6 md:px-10 pt-24 pb-24">
      <h3 className="text-center uppercase tracking-[20px] text-gray-400 text-xl md:text-2xl">
        Projects
      </h3>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 pt-10">
        {projects.map((project) => (
          <motion.article
            key={project._id}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col overflow-hidden rounded-2xl bg-nightCard border border-white/5"
          >
            <a href={project.linkToBuild} target="_blank" rel="noopener noreferrer">
              <img
                className={`w-full aspect-[16/10] bg-white ${
                  project.image.endsWith(".svg") ? "object-cover" : "object-contain"
                }`}
                src={project.image}
                alt={project.title}
              />
            </a>
            <div className="flex flex-1 flex-col space-y-3 p-5">
              <h4 className="text-xl font-semibold">{project.title}</h4>
              <p className="text-sm text-gray-300">{project.summary}</p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-gray-300">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li
                    key={technology._id}
                    className="rounded-full bg-darkGreen/40 px-3 py-1 text-xs"
                  >
                    {technology.title}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex gap-4 pt-2 text-sm text-lightGreen">
                {project.linkToBuild && project.linkToBuild !== project.sourceLink && (
                  <a href={project.linkToBuild} target="_blank" rel="noopener noreferrer" className="underline">
                    Live demo ↗
                  </a>
                )}
                {project.sourceLink && (
                  <a href={project.sourceLink} target="_blank" rel="noopener noreferrer" className="underline">
                    Source code ↗
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
