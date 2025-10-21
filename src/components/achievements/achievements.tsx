"use client";

import {
  Award,
  Calendar,
  CheckCircle,
  Github,
  GraduationCap,
  Star,
  Users,
} from "lucide-react";
import React from "react";

export default function Achievements() {
  const achievementsCards = [
    {
      title: "GitHub Contributions",
      value: "1,200+",
      description: "Open source contributions across various projects",
      icon: Github,
      color: "bg-gray-900 dark:bg-white text-white dark:text-gray-900",
    },
    {
      title: "Projects Delivered",
      value: "50+",
      description: "Successfully completed projects for clients worldwide",
      icon: CheckCircle,
      color: "bg-green-500 text-white",
    },
    {
      title: "Years Experience",
      value: "6+",
      description: "Professional software development experience",
      icon: Calendar,
      color: "bg-blue-500 text-white",
    },
    {
      title: "Team Leadership",
      value: "15+",
      description: "Developers mentored and led in various projects",
      icon: Users,
      color: "bg-purple-500 text-white",
    },
    {
      title: "Tech Articles",
      value: "25+",
      description: "Technical blog posts and tutorials published",
      icon: Award,
      color: "bg-orange-500 text-white",
    },
    {
      title: "Client Satisfaction",
      value: "98%",
      description: "Average client satisfaction rating across all projects",
      icon: Star,
      color: "bg-yellow-500 text-white",
    },
  ];
  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white flex items-center justify-center">
          <Award className="h-8 w-8 mr-3 text-yellow-500" />
          Achievements & Milestones
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Key metrics and accomplishments throughout my development journey
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievementsCards.map((ac, index) => {
          const Icon = ac.icon;
          return (
            <div
              key={`ach-${index}`}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-full ${ac.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {ac.value}
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {ac.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {ac.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Certifications Section */}
      <div className="mt-12">
        <h3 className="text-2xl font-bold text-center mb-8 text-gray-900 dark:text-white flex items-center justify-center">
          <GraduationCap className="h-6 w-6 mr-2 text-blue-500" />
          Certifications & Learning
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="text-lg font-bold">
                  AWS Certified Solutions Architect
                </h4>
                <p className="text-blue-100">Amazon Web Services</p>
              </div>
              <Award className="h-8 w-8 text-blue-200" />
            </div>
            <p className="text-blue-100 text-sm mb-3">
              Professional level certification in cloud architecture and best
              practices
            </p>
            <span className="text-xs bg-blue-400 px-2 py-1 rounded">
              Valid until 2026
            </span>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="text-lg font-bold">Advanced React Developer</h4>
                <p className="text-purple-100">Meta (Facebook)</p>
              </div>
              <Award className="h-8 w-8 text-purple-200" />
            </div>
            <p className="text-purple-100 text-sm mb-3">
              Advanced concepts in React development, hooks, and performance
              optimization
            </p>
            <span className="text-xs bg-purple-400 px-2 py-1 rounded">
              Completed 2023
            </span>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="text-lg font-bold">
                  Machine Learning Engineering
                </h4>
                <p className="text-green-100">Stanford University</p>
              </div>
              <Award className="h-8 w-8 text-green-200" />
            </div>
            <p className="text-green-100 text-sm mb-3">
              Comprehensive course covering ML algorithms, deployment, and
              production systems
            </p>
            <span className="text-xs bg-green-400 px-2 py-1 rounded">
              Completed 2024
            </span>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="text-lg font-bold">
                  Full Stack Web Development
                </h4>
                <p className="text-orange-100">The Odin Project</p>
              </div>
              <Award className="h-8 w-8 text-orange-200" />
            </div>
            <p className="text-orange-100 text-sm mb-3">
              Comprehensive full-stack development program covering modern web
              technologies
            </p>
            <span className="text-xs bg-orange-400 px-2 py-1 rounded">
              Completed 2019
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
