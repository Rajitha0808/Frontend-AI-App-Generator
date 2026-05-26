"use client";

import { useState } from "react";

export default function Home() {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleGenerate = () => {
    if (!idea.trim()) return;

    setLoading(true);

    setTimeout(() => {
      setResult({
        name: "CampusBite",
        description:
          "A smart AI-powered food delivery platform designed for students.",
        features: [
          "AI Recommendations",
          "User Authentication",
          "Order Tracking",
          "Payment Integration",
        ],
        stack: "React + Node + PostgreSQL",
      });

      setLoading(false);
    }, 1800);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 border-b border-white/10">
        <h1 className="text-2xl font-bold text-cyan-400">
          AI App Generator
        </h1>

        <button className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-600 transition">
          Get Started
        </button>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h1 className="text-5xl font-bold leading-tight">
          Build App Ideas
          <span className="text-cyan-400"> with AI</span>
        </h1>

        <p className="mt-5 text-slate-300 text-lg max-w-2xl mx-auto">
          Describe your app idea and generate product concepts,
          features, and tech suggestions instantly.
        </p>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6">

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h3 className="text-xl font-semibold mb-3 text-cyan-400">
            Smart Suggestions
          </h3>
          <p className="text-slate-300">
            Generate AI-powered product ideas and descriptions.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h3 className="text-xl font-semibold mb-3 text-cyan-400">
            Feature Planning
          </h3>
          <p className="text-slate-300">
            Discover useful features for your application.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h3 className="text-xl font-semibold mb-3 text-cyan-400">
            Tech Stack Ideas
          </h3>
          <p className="text-slate-300">
            Get suggested technologies and architecture ideas.
          </p>
        </div>
      </section>

      {/* Generator */}
      <section className="max-w-4xl mx-auto px-6 py-16">

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">

          <h2 className="text-3xl font-bold mb-6 text-center">
            Generate Your App Idea
          </h2>

          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Example: AI-based food delivery app for students..."
            className="w-full h-36 rounded-xl bg-slate-900 border border-slate-700 p-4 text-white outline-none focus:border-cyan-400"
          />

          <button
            onClick={handleGenerate}
            className="mt-5 w-full bg-cyan-500 hover:bg-cyan-600 transition py-3 rounded-xl text-lg font-semibold"
          >
            Generate
          </button>

          {/* Loading */}
          {loading && (
            <div className="mt-8 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-cyan-400 border-t-transparent mx-auto"></div>
              <p className="mt-4 text-slate-300">
                AI is generating...
              </p>
            </div>
          )}

          {/* Result */}
          {result && !loading && (
            <div className="mt-10 space-y-5">

              <div className="bg-slate-900 rounded-2xl p-5 border border-slate-700">
                <h3 className="text-cyan-400 text-xl font-bold">
                  App Name
                </h3>
                <p className="mt-2">{result.name}</p>
              </div>

              <div className="bg-slate-900 rounded-2xl p-5 border border-slate-700">
                <h3 className="text-cyan-400 text-xl font-bold">
                  Description
                </h3>
                <p className="mt-2">{result.description}</p>
              </div>

              <div className="bg-slate-900 rounded-2xl p-5 border border-slate-700">
                <h3 className="text-cyan-400 text-xl font-bold">
                  Features
                </h3>

                <ul className="mt-2 list-disc list-inside text-slate-300">
                  {result.features.map((f: string, i: number) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-900 rounded-2xl p-5 border border-slate-700">
                <h3 className="text-cyan-400 text-xl font-bold">
                  Suggested Stack
                </h3>
                <p className="mt-2">{result.stack}</p>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}