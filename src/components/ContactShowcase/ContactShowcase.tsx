"use client";

import {
  Clock,
  Coffee,
  Github,
  Globe,
  Heart,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  TrendingUp,
  Twitter,
  Youtube,
} from "lucide-react";
import React, { useCallback } from "react";

const ContactShowcase = () => {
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
  return (
    <>
      {/* Contact Grid (the block you pasted) */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
              <Mail className="h-5 w-5 mr-2 text-blue-500" />
              Get in Touch
            </h3>

            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer">
                <Mail className="h-6 w-6 text-blue-500" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    Email
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    alphi.aravind@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer">
                <Phone className="h-6 w-6 text-green-500" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    Phone
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    +91 9876543210
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer">
                <MapPin className="h-6 w-6 text-red-500" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    Location
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Bangalore, India
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-200 dark:border-gray-600">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Connect with me
              </h4>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="p-3 bg-gray-900 hover:bg-gray-800 text-white rounded-full transition-colors"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="p-3 bg-blue-400 hover:bg-blue-500 text-white rounded-full transition-colors"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="p-3 bg-red-600 hover:bg-red-700 text-white rounded-full transition-colors"
                >
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
              <Send className="h-5 w-5 mr-2 text-purple-500" />
              Send Message
            </h3>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                  placeholder="Project discussion"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors resize-none"
                  placeholder="Tell me about your project or idea..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <Send className="h-5 w-5" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-600 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button
              onClick={handleDonate}
              className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
            >
              <Heart className="h-5 w-5" />
              <span>Support My Work</span>
            </button>

            <div className="text-gray-500 dark:text-gray-400 text-sm">
              Available for freelance projects and collaborations
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-6 mt-8">
        <div className="text-center bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <Clock className="h-8 w-8 mx-auto mb-2 text-blue-500" />
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            24h
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">
            Response Time
          </div>
        </div>

        <div className="text-center bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <Globe className="h-8 w-8 mx-auto mb-2 text-green-500" />
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            Global
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">
            Remote Work
          </div>
        </div>

        <div className="text-center bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <Coffee className="h-8 w-8 mx-auto mb-2 text-orange-500" />
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            1000+
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">
            Cups of Coffee
          </div>
        </div>

        <div className="text-center bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <TrendingUp className="h-8 w-8 mx-auto mb-2 text-purple-500" />
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            100%
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">
            Dedication
          </div>
        </div>
      </div>
    </>
  );
};
export default ContactShowcase;
