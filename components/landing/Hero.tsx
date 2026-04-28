"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background glows */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div
        className="glow-orb w-[600px] h-[600px] top-[-200px] left-1/2 -translate-x-1/2 opacity-20"
        style={{ background: "radial-gradient(circle, #646cff 0%, transparent 70%)" }}
      />
      <div
        className="glow-orb w-[300px] h-[300px] bottom-[10%] left-[10%] opacity-10"
        style={{ background: "radial-gradient(circle, #a78bfa 0%, transparent 70%)" }}
      />
      <div
        className="glow-orb w-[200px] h-[200px] top-[30%] right-[10%] opacity-10"
        style={{ background: "radial-gradient(circle, #818cf8 0%, transparent 70%)" }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-purple/30 bg-accent-purple/10 text-accent-purple-light text-sm font-medium mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-accent-purple animate-pulse-slow" />
          AI-Powered Truth Classification
        </div>

        {/* Main headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-6 animate-fade-up">
          <span className="text-white">Instantly know if a</span>
          <br />
          <span className="gradient-text">statement is fact</span>
          <br />
          <span className="text-white">or opinion</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up" style={{ animationDelay: "0.1s" }}>
          SovrenAI analyzes any text and classifies each sentence across five truth tiers — from
          Established Fact to Unsupported Claim — with confidence scores and source context.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <Link
            href="/login"
            className="btn-primary px-8 py-4 text-base rounded-xl flex items-center gap-2 relative overflow-hidden group"
          >
            <span className="relative z-10">Try It Free</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="#how-it-works"
            className="btn-ghost px-8 py-4 text-base rounded-xl flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-accent-purple/40 transition-colors">
              <Play className="w-3 h-3 fill-current ml-0.5" />
            </div>
            See How It Works
          </a>
        </div>

        {/* Stats row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 animate-fade-up" style={{ animationDelay: "0.3s" }}>
          {[
            { value: "93.9%", label: "Accuracy Rate" },
            { value: "834K+", label: "Words Verified" },
            { value: "<2s", label: "Analysis Time" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl sm:text-4xl font-black gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-white/40 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
