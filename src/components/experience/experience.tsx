"use client";

import {
  Briefcase,
  Calendar,
  CheckCircle,
  Download,
  MapPin,
} from "lucide-react";
import React, { useState } from "react";

type Experience = {
  title: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  tech: string[];
};

export default function Experience() {
  const [downloading, setDownloading] = useState(false);
  const RESUME_PATH = "/resume/Lakshmi_Aravind_Resume.pdf";
  const RESUME_NAME = "Lakshmi_Aravind_Resume.pdf";

  const handleDownload = async () => {
    try {
      setDownloading(true);
      const res = await fetch(RESUME_PATH);
      if (!res.ok) throw new Error(`Failed to fetch resume: ${res.status}`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = RESUME_NAME; // controls the saved filename
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert("Could not download the resume. Please try again.");
    } finally {
      setDownloading(false);
    }
  };
  const experiences: Experience[] = [
    {
      title: "Senior Full Stack Developer",
      company: "TechCorp Solutions",
      period: "2022 - Present",
      location: "Remote",
      description:
        "Leading development of enterprise-grade applications using modern tech stack. Built microservices architecture serving 1M+ users.",
      achievements: [
        "Reduced API response time by 40% through optimization",
        "Led team of 5 developers in agile environment",
        "Implemented CI/CD pipeline reducing deployment time by 60%",
      ],
      tech: ["React", "Node.js", "AWS", "Docker", "PostgreSQL"],
    },
    {
      title: "AI/ML Engineer",
      company: "InnovateLabs",
      period: "2021 - 2022",
      location: "Bangalore, India",
      description:
        "Specialized in building intelligent automation systems and machine learning pipelines for business process optimization.",
      achievements: [
        "Developed automated workflow system saving 200+ hours/week",
        "Built custom LLM applications with 95% accuracy",
        "Trained and mentored junior developers in AI/ML",
      ],
      tech: ["Python", "TensorFlow", "LangChain", "FastAPI", "MongoDB"],
    },
    {
      title: "Full Stack Developer",
      company: "StartupXYZ",
      period: "2019 - 2021",
      location: "Chennai, India",
      description:
        "Built scalable web applications from concept to production. Focused on user experience and performance optimization.",
      achievements: [
        "Developed e-commerce platform with 50k+ active users",
        "Implemented real-time chat system with 99.9% uptime",
        "Optimized database queries improving performance by 300%",
      ],
      tech: ["Vue.js", "Express.js", "MySQL", "Redis", "AWS"],
    },
  ];
  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white flex items-center justify-center">
          <Briefcase className="h-8 w-8 mr-3 text-blue-500" />
          Professional Experience
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          My journey through different roles and companies, building expertise
          in full-stack development and AI
        </p>
      </div>

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-600" />

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={`exp-${index}`}
              className="relative flex items-start space-x-8"
            >
              {/* Timeline Dot */}
              <div className="flex-shrink-0 w-16 h-16 bg-white dark:bg-gray-800 border-4 border-blue-500 rounded-full flex items-center justify-center shadow-lg">
                <Briefcase className="h-6 w-6 text-blue-500" />
              </div>

              {/* Content */}
              <div className="flex-1 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {exp.title}
                    </h3>
                    <p className="text-lg text-blue-600 dark:text-blue-400 font-medium">
                      {exp.company}
                    </p>
                  </div>
                  <div className="text-right mt-2 md:mt-0">
                    <div className="flex items-center text-gray-500 dark:text-gray-400 mb-1">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span className="text-sm">{exp.period}</span>
                    </div>
                    <div className="flex items-center text-gray-500 dark:text-gray-400">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span className="text-sm">{exp.location}</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {exp.description}
                </p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Key Achievements:
                  </h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((ach, idx) => (
                      <li
                        key={`exp-${index}-ach-${idx}`}
                        className="flex items-start text-sm text-gray-600 dark:text-gray-300"
                      >
                        <CheckCircle className="h-4 w-4 mr-2 mt-0.5 text-green-500 flex-shrink-0" />
                        {ach}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t, idx) => (
                    <span
                      key={`exp-${index}-tech-${idx}`}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Download Resume Button */}
      <div className="text-center mt-12">
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center mx-auto space-x-2"
        >
          <Download
            className={`h-5 w-5 ${downloading ? "animate-pulse" : ""}`}
          />
          <span>{downloading ? "Preparing…" : "Download Resume"}</span>
        </button>
      </div>
    </div>
  );
}
