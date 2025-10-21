"use client";

import React from "react";
import ProjectCard from "../first/first";
import { Bot, Brain, Cpu, MessageSquare } from "lucide-react";
import { Project } from "@/app/page";

export default function Agentic() {
  const agenticProjects: Project[] = [
    {
      title: "Workflow Automation Agent",
      description:
        "Intelligent agent that automates complex business workflows",
      tech: ["Python", "LangChain", "OpenAI API", "Celery"],
      icon: Bot,
      status: "Live",
      features: [
        "Natural Language Processing",
        "Task Scheduling",
        "Multi-platform Integration",
      ],
    },
    {
      title: "Code Review Assistant",
      description:
        "AI agent that performs automated code reviews and suggests improvements",
      tech: ["Python", "AST", "GPT-4", "GitHub API"],
      icon: Cpu,
      status: "Beta",
      features: [
        "Code Analysis",
        "Security Checks",
        "Performance Optimization",
      ],
    },
    {
      title: "Customer Support Agent",
      description:
        "Intelligent chatbot that handles customer inquiries and escalations",
      tech: ["Node.js", "Dialogflow", "Firebase", "Twilio"],
      icon: MessageSquare,
      status: "Live",
      features: [
        "Multi-language Support",
        "Sentiment Analysis",
        "Ticket Routing",
      ],
    },
  ];
  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white flex items_CENTER justify-center">
          <Brain className="h-8 w-8 mr-3 text-purple-500" />
          Agentic AI Projects
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Intelligent agents that automate workflows and solve complex problems
          autonomously
        </p>
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        {agenticProjects.map((project, index) => (
          <ProjectCard
            key={`agent-${index}`}
            project={project}
            type="agentic"
          />
        ))}
      </div>
    </div>
  );
}
