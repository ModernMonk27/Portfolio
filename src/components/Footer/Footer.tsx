"use client";

import React from "react";
import { Coffee, Github, Linkedin, Mail, Twitter, User } from "lucide-react";
import type { SectionId } from "@/types/sections";
import { NAV_ITEMS } from "@/types/sections";

type Props = {
  activeSection: SectionId;
  onSectionChange: (next: SectionId) => void;
};

export default function Footer({ onSectionChange }: Props) {
  const quickLinks = NAV_ITEMS.slice(0, 4);

  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <User className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Alphi Aravind
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Full Stack Developer & AI Engineer
                </p>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm max-w-md">
              Building scalable web applications and intelligent AI systems.
              Passionate about creating solutions that make a difference.
            </p>
            <div className="flex space-x-4 mt-4">
              <Github className="h-5 w-5 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white cursor-pointer transition-colors" />
              <Linkedin className="h-5 w-5 text-gray-600 dark:text-gray-300 hover:text-blue-600 cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-gray-600 dark:text-gray-300 hover:text-blue-400 cursor-pointer transition-colors" />
              <Mail className="h-5 w-5 text-gray-600 dark:text-gray-300 hover:text-red-500 cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((item) => (
                <li key={`foot-${item.id}`}>
                  <button
                    onClick={() => onSectionChange(item.id)}
                    className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li>Web Development</li>
              <li>AI/ML Solutions</li>
              <li>API Development</li>
              <li>Cloud Architecture</li>
              <li>Technical Consulting</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-600 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            &copy; {new Date().getFullYear()} Alphi Aravind. All rights
            reserved.
          </p>
          <div className="flex items-center space-x-6 mt-4 sm:mt-0 text-sm text-gray-600 dark:text-gray-300">
            <span>Made with ❤️ in India</span>
            <span className="flex items-center">
              <Coffee className="h-4 w-4 mr-1" />
              Powered by coffee
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
