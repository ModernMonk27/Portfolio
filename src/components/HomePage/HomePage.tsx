"use client";

import React, { useCallback } from "react";
import { ArrowRight, Heart } from "lucide-react";
import type { SectionId } from "@/types/sections";

// import your existing sections:
import About from "@/components/about/about";
import Achievements from "@/components/achievements/achievements";
import Blog from "@/components/blog/blog";
import Experience from "@/components/experience/experience";
import Fullstack from "@/components/fullstack/fullstack";
import Agentic from "@/components/agentic/agentic";
import TechStack from "@/components/techStack/techStack";
import Contact from "@/components/contact/contact";

type Props = {
  activeSection: SectionId;
  onSectionChange: (next: SectionId) => void;
};

export default function HomePage({ activeSection }: Props) {
  const handleDonate = useCallback(async () => {
    if (typeof window === "undefined") return;
    const amount = 10000; // paise
    const res = await fetch("/api/razorpay-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
    });
    const order = await res.json();
    if (!order?.id)
      return alert("Failed to create payment order. Try again later.");

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => {
      const options: any = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_YourKeyHere",
        amount: order.amount,
        currency: order.currency,
        name: "Donate to Alphi Aravind",
        description: "Support my work!",
        image: "/next.svg",
        order_id: order.id,
        handler: async (resp: any) => {
          const verifyRes = await fetch("/api/razorpay-verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_order_id: order.id,
              razorpay_payment_id: resp.razorpay_payment_id,
              razorpay_signature: resp.razorpay_signature,
            }),
          });
          const verifyData = await verifyRes.json();
          alert(
            verifyData.success
              ? "Thank you for your donation! Payment verified."
              : "Payment verification failed: " +
                  (verifyData.error || "Unknown error")
          );
        },
        prefill: { name: "Alphi Aravind", email: "", contact: "" },
        theme: { color: "#6366f1" },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    };
    document.body.appendChild(script);
  }, []);

  const renderContent = () => {
    switch (activeSection) {
      case "about":
        return <About />;
      case "experience":
        return <Experience />;
      case "fullstack":
        return <Fullstack />;
      case "agentic":
        return <Agentic />;
      case "tech-stack":
        return <TechStack />;
      case "achievements":
        return <Achievements />;
      case "blog":
        return <Blog />;
      case "contact":
        return <Contact />;
      default:
        return null;
    }
  };

  return (
    <>
      {/* About-page hero */}
      {activeSection === "about" && (
        <div className="mb-8 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-1 shadow-lg">
          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 text-center">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span className="text-green-600 dark:text-green-400 font-medium">
                Available for new projects
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Welcome to my Portfolio
            </h1>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Explore my journey in full-stack development and AI automation.
              Let&apos;s build something amazing together!
            </p>
          </div>
        </div>
      )}

      {renderContent()}

      {/* Support FAB */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={handleDonate}
          className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 group"
          title="Support My Work"
        >
          <Heart className="h-6 w-6 group-hover:animate-pulse" />
        </button>
      </div>

      {/* Scroll to Top */}
      <div className="fixed bottom-6 left-6 z-50">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 opacity-80 hover:opacity-100"
          title="Scroll to Top"
        >
          <ArrowRight className="h-5 w-5 -rotate-90" />
        </button>
      </div>
    </>
  );
}
