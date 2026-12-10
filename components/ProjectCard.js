import React from "react";
import Image from "next/image";

const linkStyles = {
  Website: "bg-gray-800 text-white dark:bg-gray-200 dark:text-gray-800",
  "Google Play": "bg-green-600 text-white",
  "App Store": "bg-blue-600 text-white",
};

export default function ProjectCard({ project, number, large = false }) {
  const { title, description, tech, year, imgUrl, links = [] } = project;
  const primaryUrl = links[0]?.url;
  const label = number < 10 ? `0${number}` : `${number}`;

  const cover = (
    <div className={`relative overflow-hidden ${large ? "h-96" : "h-72"}`}>
      {imgUrl ? (
        <Image
          src={imgUrl}
          alt={title}
          width={large ? 1500 : 800}
          height={large ? 1500 : 800}
          className="transform hover:scale-125 transition duration-2000 ease-out object-cover object-top h-full w-full"
        />
      ) : (
        <div className="h-full w-full bg-gradient-to-br from-indigo-900 via-blue-800 to-teal-600 flex items-center justify-center p-10">
          <span className="text-gray-50 text-3xl md:text-4xl font-bold text-center">
            {title}
          </span>
        </div>
      )}
      <h1 className="absolute top-10 left-10 text-gray-50 font-bold text-xl bg-red-500 rounded-md px-2">
        {title}
      </h1>
      <h1 className="absolute bottom-10 left-10 text-gray-50 font-bold text-xl bg-black bg-opacity-50 rounded-md px-2">
        {label}
      </h1>
    </div>
  );

  return (
    <div className="w-full flex flex-col shadow-2xl bg-white dark:bg-gray-800 rounded-md overflow-hidden">
      {primaryUrl ? (
        <a href={primaryUrl} target="_blank" rel="noopener noreferrer">
          {cover}
        </a>
      ) : (
        cover
      )}
      <div className="p-6 flex flex-col flex-grow">
        {(tech || year) && (
          <p className="font-mono text-sm text-gray-500 dark:text-gray-400">
            {[year, tech].filter(Boolean).join(" · ")}
          </p>
        )}
        {description && (
          <p className="text-gray-700 dark:text-gray-300 mt-2 flex-grow">
            {description}
          </p>
        )}
        {links.length > 0 && (
          <div className="flex flex-row flex-wrap gap-2 mt-4">
            {links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-3 py-1 rounded-md text-sm font-semibold hover:opacity-80 ${
                  linkStyles[
                    Object.keys(linkStyles).find((key) =>
                      link.label.startsWith(key)
                    ) || "Website"
                  ]
                }`}
              >
                {link.label} &rarr;
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
