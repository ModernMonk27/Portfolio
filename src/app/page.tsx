"use client";

import { useState } from "react";
import type { SectionId } from "@/types/sections";
import Sidebar from "@/components/Sidebar/Sidebar";
import Header from "@/components/header/header";
import HomePage from "@/components/HomePage/HomePage";
import Footer from "@/components/Footer/Footer";
// import Header from "@/components/layout/Header";
// import Sidebar from "@/components/layout/Sidebar";
// import HomePage from "@/components/layout/HomePage";
// import Footer from "@/components/layout/Footer";

export default function EnhancedPortfolioShell() {
  const [activeSection, setActiveSection] = useState<SectionId>("about");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar (controlled) */}
      <Sidebar
        open={isSidebarOpen}
        onOpenChange={setIsSidebarOpen}
        activeSection={activeSection}
        onSectionChange={(next) => {
          setActiveSection(next);
          setIsSidebarOpen(false); // close drawer on mobile after navigation
        }}
      />

      {/* Main column */}
      <div className="flex-1 lg:ml-0 flex flex-col">
        <Header onOpenSidebar={() => setIsSidebarOpen(true)} />

        <main className="p-4 sm:p-6 flex-1">
          <div className="max-w-7xl mx-auto">
            <HomePage
              activeSection={activeSection}
              onSectionChange={setActiveSection}
            />
          </div>
        </main>

        <Footer
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />
      </div>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
