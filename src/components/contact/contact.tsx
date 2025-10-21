"use client";

import { Mail } from "lucide-react";
import React from "react";
import ContactShowcase from "../ContactShowcase/ContactShowcase";

export default function Contact() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text_WHITE flex items-center justify-center">
          <Mail className="h-8 w-8 mr-3 text-blue-500" />
          Get In Touch
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Let's discuss your next project or collaboration opportunity
        </p>
      </div>
      <ContactShowcase />
    </div>
  );
}
