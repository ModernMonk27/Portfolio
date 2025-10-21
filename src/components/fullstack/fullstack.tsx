"use client";

import React from "react";
import ProjectCard from "../first/first";
import { BarChart3, Code, MessageSquare, ShoppingCart } from "lucide-react";
import { Project } from "@/app/page";

export default function Fullstack() {
  const fullStackProjects: Project[] = [
    {
      title: "E-Commerce Platform",
      description:
        "Scalable multi-vendor marketplace with real-time inventory management",
      tech: ["React", "Node.js", "MongoDB", "Redis"],
      icon: ShoppingCart,
      status: "Live",
      features: ["Payment Gateway", "Admin Dashboard", "Real-time Analytics"],
    },
    {
      title: "Social Collaboration Hub",
      description: "Real-time chat and project collaboration platform",
      tech: ["Next.js", "Socket.io", "PostgreSQL", "AWS"],
      icon: MessageSquare,
      status: "Beta",
      features: ["Video Calls", "File Sharing", "Team Management"],
    },
    {
      title: "Analytics Dashboard",
      description:
        "Business intelligence platform with interactive visualizations",
      tech: ["React", "D3.js", "Python", "FastAPI"],
      icon: BarChart3,
      status: "Live",
      features: ["Custom Charts", "Data Export", "Real-time Updates"],
    },
  ];
  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white flex items-center justify-center">
          <Code className="h-8 w-8 mr-3 text-blue-500" />
          Full Stack Projects
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Scalable web applications built with modern technologies and best
          practices
        </p>
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        {fullStackProjects.map((project, index) => (
          <ProjectCard
            key={`full-${index}`}
            project={project}
            type="fullstack"
          />
        ))}
      </div>
    </div>
  );
}
