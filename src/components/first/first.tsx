"use client";

import { ExternalLink, Star } from "lucide-react";
import React from "react";
type Project = {
  title: string;
  description: string;
  tech: string[];
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  status: "Live" | "Beta" | string;
  features: string[];
};

const ProjectCard = ({ project, type }: { project: Project; type: string }) => {
  const Icon = project.icon;
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div
            className={`p-2 rounded-lg ${
              type === "fullstack"
                ? "bg-blue-100 dark:bg-blue-900"
                : "bg-purple-100 dark:bg-purple-900"
            }`}
          >
            <Icon
              className={`h-6 w-6 ${
                type === "fullstack"
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-purple-600 dark:text-purple-400"
              }`}
            />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {project.title}
            </h3>
            <span
              className={`inline-block px-2 py-1 text-xs rounded-full ${
                project.status === "Live"
                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                  : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
              }`}
            >
              {project.status}
            </span>
          </div>
        </div>
        <ExternalLink className="h-5 w-5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer" />
      </div>

      <p className="text-gray-600 dark:text-gray-300 mb-4">
        {project.description}
      </p>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Technologies:
        </h4>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t, i) => (
            <span
              key={`${project.title}-tech-${i}`}
              className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Key Features:
        </h4>
        <ul className="space-y-1">
          {project.features.map((f, i) => (
            <li
              key={`${project.title}-feat-${i}`}
              className="flex items-center text-sm text-gray-600 dark:text-gray-300"
            >
              <Star className="h-3 w-3 mr-2 text-yellow-500" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProjectCard;
