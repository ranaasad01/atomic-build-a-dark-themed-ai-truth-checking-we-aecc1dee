import { PublicNav } from "@/components/layout/PublicNav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/landing/Hero";
import { MockBrowser } from "@/components/landing/MockBrowser";
import { ExploreCards } from "@/components/landing/ExploreCards";
import Link from "next/link";
import { Check, Zap, Shield, Globe, FileText, Activity, ArrowRight, Quote } from "lucide-react";

const features = [
  { icon: Zap, title: "Real-Time Analysis", description: "Get truth classifications in under 2 seconds with our optimized inference pipeline.", color: "text-accent-purple", bg: "bg-accent-purple/10" },
  { icon: Shield, title: "5-Tier Classification", description: "From Established Fact to Unsupported Claim — nuanced tiers beyond simple true/false.", color: "text-tier-fact", bg: "bg-tier-fact/10" },
  { icon: Globe, title: "Web Cross-Reference", description: "Automatically searches credible sources to validate or challenge each claim.", color: "text-emerald-400", bg: "bg-emerald-400/10" },
  { icon: FileText, title: "Document Audit", description: "Upload entire documents and get a sentence-by-sentence truth breakdown.", color: "text-tier-opinion", bg: "bg-tier-opinion/10" },
  { icon: Activity, title: "Confidence Scores", description: "Every classification comes with a percentage confidence score and explanation.", color: "text-tier-contested", bg: "bg-tier-contested/10" },
  { icon: Check, title: "API Access", description: "Integrate truth-checking directly into your apps with our REST API.", color: "text-accent-purple-light", bg: "bg-accent-purple-light/10" },
];

const testimonials = [
  { quote: "SovrenAI has transformed how our newsroom fact-checks breaking stories. What used to take hours now takes seconds.", author: "Sarah Chen", role: "Senior Editor, The Daily Dispatch", avatar: "SC" },
  { quote: "The 5-tier classification system is brilliant. It captures the nuance that simple true/false systems miss entirely.", author: "Dr. Marcus Webb", role: "Research Director, Stanford Media Lab", avatar: "MW" },
  { quote: "We integrated the API into our content pipeline. Our misinformation detection rate improved by 340%.", author: "Priya Nair", role: "CTO, FactStream Inc.", avatar: "PN" },
];

const steps = [
  { num: "01", title: "Paste or type your text", description: "Enter any statement, paragraph, or document into the SovrenAI interface." },
  { num: "02", title: "AI segments & embeds", description: "Our model splits text into sentences and creates semantic embeddings for each claim." },
  { num: "03", title: "Cross-reference search", description: "Each claim is matched against a curated database of credible sources and scientific literature." },
  { num: "04", title: "Receive your Truth Receipt", description: "Get a color-coded breakdown with tier badges, confidence scores, and source context." },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <PublicNav />

      {/* Hero */}
      <Hero />

      {/* Mock Browser Demo */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              See it in <span className="gradient-text">action</span>
            </h2>
            <p className="text-white/40 text-sm">Real-time truth classification across 5 tiers</p>
          </div>
          <MockBrowser />
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 bg-bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent-purple/20 bg-accent-purple/5 text-accent-purple text-xs font-semibold mb-4">HOW IT WORKS</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              From text to truth in <span className="gradient-text">4 steps</span>
            </h2>
            <p className="text-white/40 max-w-xl mx-auto">Our multi-stage pipeline delivers nuanced truth classification with source context — all in under 2 seconds.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="glass-card rounded-2xl p-6 hover-lift relative">
                <div className="text-4xl font-black text-accent-purple/20 font-mono mb-4">{step.num}</div>
                <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{step.description}</p>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 -translate-y-1/2 z-10">
                    <ArrowRight className="w-5 h-5 text-white/20" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent-purple/20 bg-accent-purple/5 text-accent-purple text-xs font-semibold mb-4">FEATURES</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Everything you need to <span className="gradient-text">verify truth</span>
            </h2>
            <p className="text-white/40 max-w-xl mx-auto">A complete truth-checking toolkit built for journalists, researchers, and anyone who cares about accuracy.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={i} className="glass-card rounded-2xl p-6 hover-lift">
                  <div className={"w-10 h-10 rounded-xl flex items-center justify-center mb-4 " + feature.bg}>
                    <Icon className={"w-5 h-5 " + feature.color} />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Trusted by <span className="gradient-text">truth-seekers</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="glass-card rounded-2xl p-6 hover-lift">
                <Quote className="w-6 h-6 text-accent-purple/40 mb-4" />
                <p className="text-sm text-white/70 leading-relaxed mb-5 italic">{t.quote}</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-purple to-accent-purple-light flex items-center justify-center text-white text-xs font-bold">{t.avatar}</div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.author}</div>
                    <div className="text-xs text-white/40">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Cards */}
      <ExploreCards />

      {/* CTA Banner */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card-static rounded-3xl p-12 text-center relative overflow-hidden border border-accent-purple/20" style={{ background: "linear-gradient(135deg, rgba(100,108,255,0.1) 0%, rgba(129,140,248,0.05) 100%)" }}>
            <div className="glow-orb w-64 h-64 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" style={{ background: "radial-gradient(circle, #646cff 0%, transparent 70%)" }} />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
                Start verifying truth <span className="gradient-text">today</span>
              </h2>
              <p className="text-white/50 mb-8 max-w-lg mx-auto">Join thousands of journalists, researchers, and critical thinkers who rely on SovrenAI every day.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/login" className="btn-primary px-8 py-4 text-base rounded-xl flex items-center gap-2 group">
                  <span className="relative z-10">Get Started Free</span>
                  <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/pricing" className="btn-ghost px-8 py-4 text-base rounded-xl">
                  View Pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
