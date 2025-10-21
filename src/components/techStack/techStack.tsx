"use client";

import React from "react";
import TechBar from "../second/second";
import { Brain, Cloud, Database, Layers, Smartphone } from "lucide-react";

type TechItem = { name: string; level: number; color: string };

export default function TechStack() {
  const techStack: { [k: string]: TechItem[] } = {
    frontend: [
      { name: "React", level: 95, color: "bg-blue-500" },
      { name: "Next.js", level: 90, color: "bg-black" },
      { name: "TypeScript", level: 85, color: "bg-blue-600" },
      { name: "Tailwind CSS", level: 92, color: "bg-cyan-500" },
    ],
    backend: [
      { name: "Node.js", level: 90, color: "bg-green-500" },
      { name: "Python", level: 88, color: "bg-yellow-500" },
      { name: "FastAPI", level: 85, color: "bg-teal-500" },
      { name: "Express.js", level: 92, color: "bg-gray-600" },
    ],
    ai: [
      { name: "LangChain", level: 88, color: "bg-purple-500" },
      { name: "OpenAI API", level: 90, color: "bg-green-600" },
      { name: "Hugging Face", level: 75, color: "bg-yellow-600" },
      { name: "TensorFlow", level: 70, color: "bg-orange-500" },
    ],
    cloud: [
      { name: "AWS", level: 85, color: "bg-orange-600" },
      { name: "Azure", level: 80, color: "bg-blue-600" },
      { name: "Docker", level: 88, color: "bg-blue-700" },
      { name: "Kubernetes", level: 75, color: "bg-blue-800" },
    ],
  };
  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white flex items-center justify-center">
          <Layers className="h-8 w-8 mr-3 text-green-500" />
          Technology Stack
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx_auto">
          My expertise across different technologies and frameworks
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white flex items-center">
            <Smartphone className="h-6 w-6 mr-2 text-blue-500" />
            Frontend
          </h3>
          {techStack.frontend.map((t, i) => (
            <TechBar key={`fe-${i}`} tech={t} />
          ))}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white flex items-center">
            <Database className="h-6 w-6 mr-2 text-green-500" />
            Backend
          </h3>
          {techStack.backend.map((t, i) => (
            <TechBar key={`be-${i}`} tech={t} />
          ))}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white flex items-center">
            <Brain className="h-6 w-6 mr-2 text-purple-500" />
            AI & Machine Learning
          </h3>
          {techStack.ai.map((t, i) => (
            <TechBar key={`ai-${i}`} tech={t} />
          ))}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white flex items-center">
            <Cloud className="h-6 w-6 mr-2 text-orange-500" />
            Cloud & DevOps
          </h3>
          {techStack.cloud.map((t, i) => (
            <TechBar key={`cl-${i}`} tech={t} />
          ))}
        </div>
      </div>
    </div>
  );
}
