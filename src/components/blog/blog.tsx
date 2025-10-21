"use client";

import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Heart,
  Send,
} from "lucide-react";
import React from "react";

export default function Blog() {
  const blogPosts = [
    {
      title: "Building Scalable Microservices with Node.js",
      excerpt:
        "Learn how to design and implement microservices architecture that can handle millions of requests...",
      date: "2024-09-15",
      readTime: "8 min read",
      tags: ["Node.js", "Microservices", "Architecture"],
      image: "🏗️",
    },
    {
      title: "The Future of Agentic AI in Business Automation",
      excerpt:
        "Exploring how intelligent agents are revolutionizing business processes and what it means for developers...",
      date: "2024-09-10",
      readTime: "12 min read",
      tags: ["AI", "Automation", "Business"],
      image: "🤖",
    },
    {
      title: "React Performance Optimization: Advanced Techniques",
      excerpt:
        "Deep dive into advanced React optimization strategies that can dramatically improve your app performance...",
      date: "2024-09-05",
      readTime: "10 min read",
      tags: ["React", "Performance", "Frontend"],
      image: "⚡",
    },
    {
      title: "Building Real-time Applications with WebSockets",
      excerpt:
        "Complete guide to implementing real-time features in your web applications using WebSocket technology...",
      date: "2024-08-28",
      readTime: "15 min read",
      tags: ["WebSockets", "Real-time", "Backend"],
      image: "🔄",
    },
  ];
  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white flex items-center justify-center">
          <BookOpen className="h-8 w-8 mr-3 text-green-500" />
          Tech Blog & Articles
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Sharing knowledge and insights about web development, AI, and emerging
          technologies
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {blogPosts.map((post, index) => (
          <article
            key={`post-${index}`}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
          >
            <div className="p-6">
              <div className="flex items-start space-x-4 mb-4">
                <div className="text-4xl">{post.image}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(post.date).toLocaleDateString()}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {post.title}
                  </h3>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag, tagIndex) => (
                  <span
                    key={`${post.title}-tag-${tagIndex}`}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium flex items-center space-x-2 transition-colors">
                  <span>Read More</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <div className="flex items-center space-x-3 text-gray-500 dark:text-gray-400">
                  <button className="hover:text-red-500 transition-colors">
                    <Heart className="h-4 w-4" />
                  </button>
                  <button className="hover:text-blue-500 transition-colors">
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="text-center">
        <button className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center mx-auto space-x-2">
          <BookOpen className="h-5 w-5" />
          <span>View All Articles</span>
        </button>
      </div>
    </div>
  );
}
