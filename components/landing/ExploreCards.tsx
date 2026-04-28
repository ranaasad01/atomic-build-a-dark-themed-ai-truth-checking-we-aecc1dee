"use client";
import Link from "next/link";
import { ArrowRight, Sparkles, Star, Users } from "lucide-react";

const cards = [
  {
    icon: Sparkles,
    title: "How It Works",
    description:
      "SovrenAI uses a multi-stage pipeline: sentence segmentation, semantic embedding, cross-reference search, and tier classification — all in under 2 seconds.",
    href: "#how-it-works",
    color: "from-accent-purple/20 to-accent-indigo/10",
    iconColor: "text-accent-purple",
    iconBg: "bg-accent-purple/15",
    steps: ["Segment text", "Embed semantics", "Cross-reference", "Classify tier"],
  },
  {
    icon: Star,
    title: "Features",
    description:
      "Five-tier truth classification, confidence scores, source citations, bulk document analysis, API access, and real-time streaming responses.",
    href: "#features",
    color: "from-tier-fact/10 to-emerald-900/10",
    iconColor: "text-tier-fact",
    iconBg: "bg-tier-fact/15",
    steps: ["5-tier system", "Confidence scores", "Source citations", "API access"],
  },
  {
    icon: Users,
    title: "Use Cases",
    description:
      "Journalists verifying sources, researchers auditing papers, educators teaching critical thinking, and businesses monitoring brand claims.",
    href: "#use-cases",
    color: "from-tier-opinion/10 to-amber-900/10",
    iconColor: "text-tier-opinion",
    iconBg: "bg-tier-opinion/15",
    steps: ["Journalism", "Research", "Education", "Business"],
  },
];

export function ExploreCards() {
  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Explore <span className="gradient-text">SovrenAI</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            Everything you need to verify claims, audit documents, and build trust in information.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <Link
                key={i}
                href={card.href}
                className="glass-card rounded-2xl p-6 group block hover-lift"
              >
                {/* Icon */}
                <div className={"w-12 h-12 rounded-xl flex items-center justify-center mb-5 " + card.iconBg}>
                  <Icon className={"w-6 h-6 " + card.iconColor} />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-accent-purple-light transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed mb-5">{card.description}</p>

                {/* Steps */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {card.steps.map((step, j) => (
                    <span
                      key={j}
                      className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/8 text-white/50"
                    >
                      {step}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div className={"flex items-center gap-1.5 text-sm font-semibold " + card.iconColor}>
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
