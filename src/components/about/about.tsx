"use client";

import { Brain, Code, Globe, Heart, Rocket, User, Zap } from "lucide-react";
import React, { useCallback } from "react";

export default function About() {
  const handleDonate = useCallback(async () => {
    if (typeof window === "undefined") return;
    const amount = 10000; // in paise
    const res = await fetch("/api/razorpay-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
    });
    const order = await res.json();
    if (!order?.id) {
      alert("Failed to create payment order. Try again later.");
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => {
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_YourKeyHere",
        amount: order.amount,
        currency: order.currency,
        name: "Donate to Lakshmi Aravind",
        description: "Support my work!",
        image: "/next.svg",
        order_id: order.id,
        handler: async function (response: any) {
          const verifyRes = await fetch("/api/razorpay-verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_order_id: order.id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });
          const verifyData = await verifyRes.json();
          if (verifyData.success) {
            alert("Thank you for your donation! Payment verified.");
          } else {
            alert(
              "Payment verification failed: " +
                (verifyData.error || "Unknown error")
            );
          }
        },
        prefill: {
          name: "Alphi Aravind",
          email: "",
          contact: "",
        },
        theme: { color: "#6366f1" },
      } as any;
      // @ts-expect-error - Razorpay injected on window
      const rzp = new window.Razorpay(options);
      rzp.open();
    };
    document.body.appendChild(script);
  }, []);
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
        <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
          <div className="relative">
            <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <User className="h-16 w-16 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 bg-green-500 w-8 h-8 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">6Y</span>
            </div>
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-bold mb-2">Lakshmi Aravind</h1>
            <h2 className="text-xl font-medium mb-4 opacity-90">
              Full Stack Developer & Agentic AI Builder
            </h2>
            <p className="text-lg opacity-90 max-w-2xl">
              Passionate about building scalable web applications and
              intelligent AI agents. 6 years of experience turning complex
              problems into elegant solutions.
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white flex items-center">
            <Rocket className="h-6 w-6 mr-2 text-blue-500" />
            My Journey
          </h3>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <h4 className="font-semibold text-gray-900 dark:text-white">
                2018 - Started Journey
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                Began with web development fundamentals
              </p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <h4 className="font-semibold text-gray-900 dark:text-white">
                2020 - Full Stack Mastery
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                Advanced to complex full-stack applications
              </p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h4 className="font-semibold text-gray-900 dark:text-white">
                2023 - AI Revolution
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                Specialized in Agentic AI and automation
              </p>
            </div>
            <div className="border-l-4 border-orange-500 pl-4">
              <h4 className="font-semibold text-gray-900 dark:text-white">
                2024 - Innovation Leader
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                Building next-gen intelligent systems
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white flex items-center">
            <Zap className="h-6 w-6 mr-2 text-yellow-500" />
            What Drives Me
          </h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <Brain className="h-5 w-5 mt-1 text-purple-500" />
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  AI Innovation
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Building intelligent systems that solve real problems
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Code className="h-5 w-5 mt-1 text-blue-500" />
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Clean Code
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Writing maintainable, scalable applications
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Globe className="h-5 w-5 mt-1 text-green-500" />
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Global Impact
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Creating solutions that make a difference
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={handleDonate}
          className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center mx-auto space-x-2"
        >
          <Heart className="h-5 w-5" />
          <span>Support My Work</span>
        </button>
        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
          Help me build more amazing projects! Secure payments via Razorpay.
        </p>
      </div>
    </div>
  );
}
