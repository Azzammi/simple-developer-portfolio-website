import userData from "@constants/data";
import React from "react";

export default function Experience() {
  return (
    <section className="bg-white dark:bg-gray-800">
      <div className="max-w-6xl mx-auto h-48 bg-white dark:bg-gray-800">
        <h1 className=" text-5xl md:text-9xl font-bold py-20 text-center md:text-left">
          Experience
        </h1>
      </div>
      <div className="bg-[#F1F1F1] dark:bg-gray-900 -mt-4">
        <div className="max-w-4xl mx-auto px-4 pt-20 pb-24">
          <SectionHeading>Work</SectionHeading>
          {/* Timeline */}
          <ol className="relative border-l-2 border-gray-300 dark:border-gray-600 ml-2 md:ml-3">
            {userData.experience.map((exp) => (
              <ExperienceItem key={`${exp.title}-${exp.period}`} exp={exp} />
            ))}
          </ol>

          <SectionHeading className="mt-20">Education</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {userData.education.map((edu) => (
              <EducationCard key={edu.title} edu={edu} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const SectionHeading = ({ children, className = "" }) => (
  <h2
    className={`text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-8 ${className}`}
  >
    {children}
  </h2>
);

const ExperienceItem = ({ exp }) => {
  const {
    title,
    company,
    companyLink,
    period,
    location,
    current,
    context,
    highlights = [],
    tech = [],
  } = exp;

  return (
    <li className="relative pl-8 md:pl-12 pb-12 last:pb-0">
      {/* Timeline dot */}
      <span className="absolute -left-2 top-7 flex h-4 w-4">
        {current && (
          <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping"></span>
        )}
        <span
          className={`relative inline-flex h-4 w-4 rounded-full border-2 border-[#F1F1F1] dark:border-gray-900 ${
            current ? "bg-green-500" : "bg-gray-400 dark:bg-gray-500"
          }`}
        ></span>
      </span>

      <article className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-md p-6 md:p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-gray-50 leading-snug">
              {title}
            </h3>
            {companyLink ? (
              <a
                href={companyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-medium text-red-600 dark:text-red-400 hover:underline"
              >
                {company}
              </a>
            ) : (
              <p className="text-lg font-medium text-red-600 dark:text-red-400">
                {company}
              </p>
            )}
          </div>
          {current && (
            <span className="self-start whitespace-nowrap rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
              Current
            </span>
          )}
        </div>

        {/* Meta */}
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 font-mono">
          {period}
          {location && <span className="mx-2">·</span>}
          {location}
        </p>

        {context && (
          <p className="mt-4 text-base italic text-gray-600 dark:text-gray-300">
            {context}
          </p>
        )}

        {/* Highlights */}
        {highlights.length > 0 && (
          <ul className="mt-4 space-y-2 list-disc pl-5 marker:text-gray-400 text-base leading-relaxed text-gray-700 dark:text-gray-300">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        {/* Tech */}
        {tech.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {tech.map((t) => (
              <span
                key={t}
                className="rounded-md bg-gray-100 dark:bg-gray-700 px-2 py-1 text-xs font-medium text-gray-700 dark:text-gray-200"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </article>
    </li>
  );
};

const EducationCard = ({ edu }) => {
  const { title, school, link, period } = edu;
  return (
    <article className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-900 dark:text-gray-50 leading-snug">
        {title}
      </h3>
      {link ? (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-red-600 dark:text-red-400 hover:underline"
        >
          {school}
        </a>
      ) : (
        <p className="font-medium text-red-600 dark:text-red-400">{school}</p>
      )}
      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 font-mono">
        {period}
      </p>
    </article>
  );
};
