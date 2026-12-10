import React from "react";
import { Experience } from "../typings";

type Props = { experience: Experience };

const fmt = (d?: string) =>
  d ? new Date(d).toLocaleDateString("en-GB", { month: "short", year: "numeric" }) : "";

export default function ExperienceCard({ experience }: Props) {
  return (
    <article className=" flex drop-shadow-xl flex-col rounded-3xl items-center space-y-0 flex-shrink-0 w-72  md:w-[600px] xl:w-[700px] snap-center bg-nightCard bg-gradient-to-tr from-nightCard to-darkGreen/30 border border-white/5 p-5 md:p-10 hover:opacity-100 opacity-100 cursor-pointer transition-opacity duration-200 ">
      <div className="w-full px-0 md:px-10">
        <div className=" md:flex md:justify-between items-center">
          <div>
            <h4 className="text-lg md:text-3xl font-light text-gray-100">
              {experience?.jobTitle}
            </h4>
            <p className="font-bold text-md md:text-2xl  mt-1 text-lightGreen">
              {experience?.company}
            </p>
            <div className="flex space-x-2 my-2">
              {experience?.technologies.map((technology) => (
                <img
                  key={technology._id}
                  className="h-10 w-10 rounded-full object-cover"
                  src={technology?.image}
                  alt=""
                />
              ))}
            </div>
          </div>
        </div>
        <p className="uppercase py-2 md:py-5 text-gray-400 text-sm md:text-lg">
          {fmt(experience?.dateStarted)} -{" "}
          {experience.isCurrentlyWorkingHere
            ? "Present"
            : fmt(experience.dateEnded)}
        </p>
      </div>
      <ul className="px-0 md:px-10 list-disc  text-gray-100 space-y-2 pr-5 text-justify ml-0 text-sm md:text-lg pl-5 overflow-y-scroll scrollbar-thin scrollbar-track-gray-700 scrollbar-thumb-darkGreen/80">
        {experience?.points.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>
    </article>
  );
}
