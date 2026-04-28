export type TierType = "Established Fact" | "Measured" | "Contested" | "Opinion" | "Unsupported";

export interface TruthResult {
  sentence: string;
  tier: TierType;
  confidence: number;
  explanation: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
  badge?: string;
}

// Mock truth classification results
export const MOCK_TRUTH_RESULTS: TruthResult[] = [
  {
    sentence: "The Earth orbits the Sun once every 365.25 days.",
    tier: "Established Fact",
    confidence: 98,
    explanation: "Verified by centuries of astronomical observation and modern space science.",
  },
  {
    sentence: "Water boils at 100°C at standard atmospheric pressure.",
    tier: "Established Fact",
    confidence: 99,
    explanation: "Fundamental physical property confirmed by reproducible scientific experiments.",
  },
  {
    sentence: "The global average temperature has risen by approximately 1.1°C since pre-industrial times.",
    tier: "Measured",
    confidence: 91,
    explanation: "Supported by multiple independent datasets from NOAA, NASA, and the IPCC.",
  },
  {
    sentence: "Renewable energy will completely replace fossil fuels by 2040.",
    tier: "Contested",
    confidence: 34,
    explanation: "Disputed among energy economists; timelines vary widely across credible projections.",
  },
  {
    sentence: "Classical music is more intellectually stimulating than pop music.",
    tier: "Opinion",
    confidence: 87,
    explanation: "Subjective value judgment with no objective scientific consensus.",
  },
  {
    sentence: "Drinking coffee every morning increases IQ by 15 points.",
    tier: "Unsupported",
    confidence: 96,
    explanation: "No peer-reviewed evidence supports this specific claim.",
  },
];

// Mock chat messages
export const MOCK_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: "1",
    role: "user",
    content: "Is it true that humans only use 10% of their brains?",
    timestamp: new Date(Date.now() - 120000),
  },
  {
    id: "2",
    role: "assistant",
    content:
      "**Verdict: Unsupported Claim** ❌\n\nThis is one of the most persistent neuroscience myths. Brain imaging studies using fMRI and PET scans show that virtually all brain regions are active at some point, and most are active almost all the time — even during sleep.\n\n**Key evidence:**\n- Neuroimaging shows activity across the entire brain\n- Evolutionary biology: a metabolically expensive organ wouldn't persist if 90% were unused\n- Brain damage to any region causes specific deficits\n\n**Confidence: 97%** — This claim is definitively false according to modern neuroscience.",
    timestamp: new Date(Date.now() - 115000),
  },
  {
    id: "3",
    role: "user",
    content: "What about the claim that the Great Wall of China is visible from space?",
    timestamp: new Date(Date.now() - 60000),
  },
  {
    id: "4",
    role: "assistant",
    content:
      "**Verdict: Contested / Mostly False** 🟠\n\nThis claim is largely a myth, though with important nuance.\n\n**The reality:**\n- From low Earth orbit (~400km, ISS altitude): The wall is theoretically possible to see under perfect conditions, but astronauts consistently report it's extremely difficult or impossible with the naked eye\n- Chinese astronaut Yang Liwei confirmed he could **not** see it during his 2003 mission\n- The wall is only ~9 meters wide — far too narrow for naked-eye visibility at orbital distances\n\n**Confidence: 89%** — The claim is misleading; it's not visible under normal conditions.",
    timestamp: new Date(Date.now() - 55000),
  },
];

// Pricing tiers
export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for individuals exploring AI truth-checking.",
    features: [
      "100 analyses per month",
      "Basic tier classification",
      "3 sentence limit per analysis",
      "Standard response time",
      "Community support",
      "Web app access",
    ],
    cta: "Get Started Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "per month",
    description: "For researchers, journalists, and power users.",
    features: [
      "Unlimited analyses",
      "Full 5-tier classification",
      "Unlimited sentence analysis",
      "Priority processing (<1s)",
      "Confidence score breakdown",
      "Source citation suggestions",
      "Export to PDF / JSON",
      "Email support",
      "API access (1,000 req/mo)",
    ],
    cta: "Start Pro Trial",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Business",
    price: "$79",
    period: "per month",
    description: "For teams, newsrooms, and enterprise workflows.",
    features: [
      "Everything in Pro",
      "Unlimited API access",
      "Team workspace (up to 25 seats)",
      "Custom model fine-tuning",
      "Bulk document analysis",
      "Webhook integrations",
      "SSO / SAML authentication",
      "Dedicated account manager",
      "SLA guarantee (99.9% uptime)",
      "Custom branding options",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

// Sidebar navigation
export const SIDEBAR_SECTIONS = [
  {
    label: "Flagship",
    icon: "Sparkles",
    items: [
      { label: "OS", icon: "Layout", href: "/app/os" },
      { label: "Create", icon: "Edit", href: "/app/create" },
      { label: "Word Processor", icon: "FileText", href: "/app/word-processor" },
      { label: "Idea Expander", icon: "GitBranch", href: "/app/idea-expander" },
      { label: "Document Builder", icon: "File", href: "/app/document-builder" },
    ],
  },
  {
    label: "Analyze",
    icon: "Activity",
    items: [
      { label: "Claim Receipt", icon: "Check", href: "/app/truth-receipt" },
      { label: "Document Audit", icon: "FileCode", href: "/app/document-audit" },
      { label: "Code", icon: "Terminal", href: "/app/code" },
    ],
  },
  {
    label: "System",
    icon: "Settings",
    items: [
      { label: "Analytics", icon: "Activity", href: "/app/analytics" },
      { label: "Inventory", icon: "Folder", href: "/app/inventory" },
      { label: "Standards", icon: "Star", href: "/app/standards" },
    ],
  },
  {
    label: "Links",
    icon: "GitFork",
    items: [
      { label: "API", icon: "Terminal", href: "/app/api-docs" },
      { label: "Reader", icon: "Eye", href: "/app/reader" },
      { label: "Settings", icon: "Settings", href: "/app/settings" },
    ],
  },
];

// Stats
export const HERO_STATS = [
  { value: "93.9%", label: "Accuracy Rate" },
  { value: "834K+", label: "Words Verified" },
  { value: "<2s", label: "Analysis Time" },
];

// Example sentences for mock browser
export const EXAMPLE_SENTENCES = [
  {
    text: "The speed of light in a vacuum is approximately 299,792 km/s.",
    tier: "Established Fact" as TierType,
    color: "fact",
  },
  {
    text: "Pineapple is the best pizza topping available.",
    tier: "Personal Opinion" as TierType,
    color: "opinion",
  },
  {
    text: "Drinking alkaline water cures most chronic diseases.",
    tier: "Unsupported Claim" as TierType,
    color: "unsupported",
  },
];

// Streaming status messages
export const STREAMING_STATUSES = [
  "Classifying your input…",
  "Searching the web…",
  "Cross-referencing sources…",
  "Generating response…",
  "Finalizing analysis…",
];

// Mock truth classifier
export function classifySentences(text: string): TruthResult[] {
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 10);

  const tiers: TierType[] = [
    "Established Fact",
    "Measured",
    "Contested",
    "Opinion",
    "Unsupported",
  ];

  const explanations: Record<TierType, string[]> = {
    "Established Fact": [
      "Verified by multiple independent scientific sources and peer-reviewed research.",
      "Confirmed by reproducible experiments and widely accepted in the scientific community.",
      "Supported by extensive empirical evidence and expert consensus.",
    ],
    Measured: [
      "Supported by credible data sources with minor methodological variations.",
      "Based on measurable evidence with some uncertainty in the exact figures.",
      "Corroborated by multiple studies with consistent findings.",
    ],
    Contested: [
      "Disputed among experts; credible sources present conflicting evidence.",
      "Subject to ongoing scientific debate with no clear consensus.",
      "Evidence exists on both sides; interpretation varies by methodology.",
    ],
    Opinion: [
      "Subjective value judgment not subject to objective verification.",
      "Personal perspective that reflects individual preferences or beliefs.",
      "Normative claim that depends on personal values and worldview.",
    ],
    Unsupported: [
      "No credible peer-reviewed evidence found to support this claim.",
      "Contradicted by established scientific literature.",
      "Lacks verifiable sources; appears to be misinformation.",
    ],
  };

  return sentences.slice(0, 8).map((sentence, i) => {
    // Deterministic pseudo-random tier based on sentence content
    const hash = sentence.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
    const tierIndex = hash % tiers.length;
    const tier = tiers[tierIndex];
    const expArr = explanations[tier];
    const explanation = expArr[hash % expArr.length];

    let confidence: number;
    switch (tier) {
      case "Established Fact":
        confidence = 90 + (hash % 10);
        break;
      case "Measured":
        confidence = 75 + (hash % 20);
        break;
      case "Contested":
        confidence = 40 + (hash % 30);
        break;
      case "Opinion":
        confidence = 80 + (hash % 15);
        break;
      case "Unsupported":
        confidence = 85 + (hash % 12);
        break;
      default:
        confidence = 70;
    }

    return { sentence, tier, confidence: Math.min(confidence, 99), explanation };
  });
}
