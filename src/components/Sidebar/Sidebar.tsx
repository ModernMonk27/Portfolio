"use client";

import React from "react";
import clsx from "clsx";
import {
  Award,
  Brain,
  Briefcase,
  Calendar,
  Code,
  Layers,
  Mail,
  User,
  X,
} from "lucide-react";
import type { SectionId } from "@/types/sections";

const ICONS: Record<SectionId, React.ComponentType<any>> = {
  about: User,
  experience: Briefcase,
  fullstack: Code,
  agentic: Brain,
  "tech-stack": Layers,
  achievements: Award,
  blog: Calendar,
  contact: Mail,
};

type SidebarProps = {
  open: boolean;
  onOpenChange: (next: boolean) => void;
  activeSection: SectionId;
  onSectionChange: (next: SectionId) => void;
};

export default function Sidebar({
  open,
  onOpenChange,
  activeSection,
  onSectionChange,
}: SidebarProps) {
  const navItems = (Object.keys(ICONS) as SectionId[]).map((id) => ({
    id,
    label:
      id === "tech-stack"
        ? "Tech Stack"
        : id === "fullstack"
        ? "Full Stack Projects"
        : id === "agentic"
        ? "Agentic AI Projects"
        : id.charAt(0).toUpperCase() + id.slice(1),
  }));

  return (
    <>
      <div
        className={clsx(
          "fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out",
          open ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0 lg:static"
        )}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            Portfolio
          </h1>
          <button
            onClick={() => onOpenChange(false)}
            className="lg:hidden p-2 rounded-md text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="p-4">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const Icon = ICONS[item.id];
              const active = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onSectionChange(item.id)}
                    className={clsx(
                      "w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors",
                      active
                        ? "bg-blue-500 text-white"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
}
