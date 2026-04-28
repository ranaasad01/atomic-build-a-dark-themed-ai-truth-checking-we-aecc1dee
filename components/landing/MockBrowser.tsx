"use client";

import { EXAMPLE_SENTENCES } from "@/lib/mock-data";
import { TierBadge } from "@/components/ui/Badge";

const tierColorMap: Record<string, string> = {
  fact: "text-tier-fact",
  opinion: "text-tier-opinion",
  unsupported: "text-tier-unsupported",
};

const tierBorderMap: Record<string, string> = {
  fact: "border-l-tier-fact",
  opinion: "border-l-tier-opinion",
  unsupported: "border-l-tier-unsupported",
};

const tierBgMap: Record<string, string> = {
  fact: "bg-tier-fact/5",
  opinion: "bg-tier-opinion/5",
  unsupported: "bg-tier-unsupported/5",
};

const confidenceMap: Record<string, string> = {
  fact: "97%",
  opinion: "88%",
  unsupported: "92%",
};

export function MockBrowser() {
  return (
    <div className="max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.1s" }}>
      {/* Browser chrome */}
      <div className="glass-card-static rounded-2xl overflow-hidden shadow-glass border border-white/10">
        {/* Title bar */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/8 bg-white/2">
          {/* Traffic lights */}
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          {/* URL bar */}
          <div className="flex-1 flex items-center gap-2 bg-white/5 rounded-lg px-3 py-1.5 border border-white/8">
            <svg className="w-3 h-3 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span className="text-xs text-white/30 font-mono">app.sovrenai.com/truth-receipt</span>
          </div>
        </div>

        {/* Browser content */}
        <div className="p-6 bg-bg-primary/60">
          {/* App header mock */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-accent-purple/20 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-sm bg-accent-purple" />
              </div>
              <span className="text-xs font-semibold text-white/60 font-mono">TRUTH RECEIPT</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-16 h-1.5 rounded-full bg-white/10" />
              <div className="w-10 h-1.5 rounded-full bg-white/10" />
            </div>
          </div>

          {/* Sentences */}
          <div className="space-y-3">
            {EXAMPLE_SENTENCES.map((example, i) => {
              const conf = confidenceMap[example.color];
              const colorClass = tierColorMap[example.color];
              const borderClass = tierBorderMap[example.color];
              const bgClass = tierBgMap[example.color];
              return (
                <div
                  key={i}
                  className={"rounded-xl border-l-2 p-4 border border-white/5 " + borderClass + " " + bgClass}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <p className="text-sm text-white/80 leading-relaxed flex-1">{example.text}</p>
                    <TierBadge tier={example.tier} size="sm" />
                  </div>
                  {/* Confidence bar */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className={"h-full rounded-full bg-current " + colorClass}
                        style={{ width: conf, opacity: 0.7 }}
                      />
                    </div>
                    <span className={"text-xs font-mono font-semibold " + colorClass}>{conf}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom bar mock */}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-white/20 font-mono">3 sentences analyzed</span>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-tier-fact/60" />
              <div className="w-2 h-2 rounded-full bg-tier-opinion/60" />
              <div className="w-2 h-2 rounded-full bg-tier-unsupported/60" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating label */}
      <div className="flex justify-center mt-4">
        <span className="text-xs text-white/30 font-mono">Live preview — try it yourself</span>
      </div>
    </div>
  );
}
