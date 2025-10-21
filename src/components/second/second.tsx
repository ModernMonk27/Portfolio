"use client";

import React from "react";

type TechItem = { name: string; level: number; color: string };

const TechBar = ({ tech }: { tech: TechItem }) => {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {tech.name}
        </span>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {tech.level}%
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div
          className={`h-2 rounded-full ${tech.color} transition-all duration-500 ease-out`}
          style={{ width: `${tech.level}%` }}
        />
      </div>
    </div>
  );
};

export default TechBar;
