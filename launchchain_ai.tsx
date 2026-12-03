import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Copy,
  Check,
  Download,
  Rocket,
  Globe,
  Layout,
  Compass,
  Zap,
  Shield,
  Cpu,
  Users,
  ArrowUpRight,
  Wand2,
  MessageSquare,
  Layers,
  CheckCircle2,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Share2,
  Terminal
} from 'lucide-react';

// ============================================================================
// CONSTANTS & PRESETS
// ============================================================================

const CATEGORIES = [
  'DeFi Protocol',
  'dApp',
  'NFT Concept',
  'Creator Community',
  'AI x Web3',
  'Infrastructure'
];

const ECOSYSTEMS = [
  'Multichain',
  'Ethereum',
  'Solana',
  'Base',
  'TON',
  'Stacks'
];

const TONES = [
  { id: 'Technical & Institutional', label: 'Technical & Institutional', desc: 'Credible, precise, protocol-grade' },
  { id: 'Sleek Consumer', label: 'Sleek Consumer', desc: 'Modern, frictionless, mainstream' },
  { id: 'Bold & Community-First', label: 'Bold & Community-First', desc: 'High-energy, meme-native, viral' }
];

const LOADING_STEPS = [
  'Analyzing Web3 positioning & narrative...',
  'Drafting high-converting landing page copy...',
  'Curating domains, handles & launch structure...'
];

const EXAMPLES = [
  {
    label: 'ZK Privacy Protocol',
    projectName: 'VeilNet',
    category: 'Infrastructure',
    ecosystem: 'Ethereum',
    tone: 'Technical & Institutional',
    coreIdea:
      'A zero-knowledge privacy layer that lets DeFi institutions and power users execute shielded swaps, private payroll, and compliant proofs of solvency without exposing wallet graphs on-chain.'
  },
  {
    label: 'AI Agent Marketplace',
    projectName: 'SynthBazaar',
    category: 'AI x Web3',
    ecosystem: 'Base',
    tone: 'Sleek Consumer',
    coreIdea:
      'An on-chain marketplace where builders deploy autonomous AI trading, research, and moderation agents with verifiable performance histories and instant USDC micro-subscriptions.'
  },
  {
    label: 'Creator DAO',
    projectName: 'PulseGuild',
    category: 'Creator Community',
    ecosystem: 'Solana',
    tone: 'Bold & Community-First',
    coreIdea:
      'A decentralized collective for independent musicians and digital artists to crowdfund drops, split royalties automatically on-chain, and unlock token-gated backstage experiences.'
  }
];

const TABS = [
  { id: 'positioning', label: 'Brand Positioning', icon: Compass },
  { id: 'copy', label: 'Website Copy', icon: Layers },
  { id: 'preview', label: 'Live Page Preview', icon: Layout },
  { id: 'domains', label: 'Domains & Handles', icon: Globe },
  { id: 'launch', label: 'Launch Plan & X Thread', icon: Rocket }
];

// ============================================================================
// CUSTOM SVG LOGO (Chain Link + Rocket in Cyan-to-Purple Gradient)
// ============================================================================

function LaunchChainLogo({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="LaunchChain AI Logo"
    >
      <defs>
        <linearGradient id="lc-grad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="55%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
        <filter id="lc-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      {/* Rounded Dark Glass Container */}
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#0b1121" stroke="url(#lc-grad)" strokeWidth="2" />
      {/* Chain Link Bottom-Left */}
      <path
        d="M19 45L15 41C12.2 38.2 12.2 33.8 15 31L22 24C24.8 21.2 29.2 21.2 32 24"
        stroke="url(#lc-grad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        filter="url(#lc-glow)"
      />
      <path
        d="M27 49C24.2 51.8 19.8 51.8 17 49L15 47"
        stroke="#22d3ee"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M22 42L29 35"
        stroke="url(#lc-grad)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Ascending Rocket Top-Right */}
      <path
        d="M32 32C35.5 24 42.5 16.5 51 14C48.5 22.5 41 29.5 33 33L32 32Z"
        fill="url(#lc-grad)"
        filter="url(#lc-glow)"
      />
      {/* Rocket Window */}
      <circle cx="42" cy="23" r="2.6" fill="#060913" />
      {/* Rocket Fins */}
      <path d="M34 25L27 25L31 30" fill="#22d3ee" opacity="0.9" />
      <path d="M39 30L39 37L34 33" fill="#a855f7" opacity="0.9" />
      {/* Rocket Exhaust Trail */}
      <path
        d="M28 36L23 41"
        stroke="#22d3ee"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ============================================================================
// GEMINI API INTEGRATION + SMART FALLBACK
// ============================================================================

const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    brandPositioning: {
      type: 'OBJECT',
      properties: {
        slogan: { type: 'STRING' },
        elevatorPitch: { type: 'STRING' },
        targetAudience: { type: 'STRING' },
        valuePillars: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              title: { type: 'STRING' },
              description: { type: 'STRING' }
            },
            required: ['title', 'description']
          }
        }
      },
      required: ['slogan', 'elevatorPitch', 'targetAudience', 'valuePillars']
    },
    websiteCopy: {
      type: 'OBJECT',
      properties: {
        heroHeadline: { type: 'STRING' },
        heroSubheadline: { type: 'STRING' },
        primaryCta: { type: 'STRING' },
        secondaryCta: { type: 'STRING' },
        features: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              title: { type: 'STRING' },
              description: { type: 'STRING' },
              badge: { type: 'STRING' }
            },
            required: ['title', 'description', 'badge']
          }
        },
        faqs: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              question: { type: 'STRING' },
              answer: { type: 'STRING' }
            },
            required: ['question', 'answer']
          }
        }
      },
      required: ['heroHeadline', 'heroSubheadline', 'primaryCta', 'secondaryCta', 'features', 'faqs']
    },
    domainDirection: {
      type: 'OBJECT',
      properties: {
        domains: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              domain: { type: 'STRING' },
              tld: { type: 'STRING' },
              reasoning: { type: 'STRING' }
            },
            required: ['domain', 'tld', 'reasoning']
          }
        },
        handles: {
          type: 'OBJECT',
          properties: {
            x: { type: 'STRING' },
            github: { type: 'STRING' },
            discord: { type: 'STRING' }
          },
          required: ['x', 'github', 'discord']
        }
      },
      required: ['domains', 'handles']
    },
    launchPlan: {
      type: 'OBJECT',
      properties: {
        phases: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              phase: { type: 'STRING' },
              timeline: { type: 'STRING' },
              objective: { type: 'STRING' },
              tasks: {
                type: 'ARRAY',
                items: { type: 'STRING' }
              }
            },
            required: ['phase', 'timeline', 'objective', 'tasks']
          }
        },
        xThread: {
          type: 'ARRAY',
          items: { type: 'STRING' }
        }
      },
      required: ['phases', 'xThread']
    }
  },
  required: ['brandPositioning', 'websiteCopy', 'domainDirection', 'launchPlan']
};

async function fetchWithBackoff(url, options, maxRetries = 3) {
  let delay = 1000;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(url, options);
      if (response.ok) return response;
      if (response.status === 429 || response.status >= 500) {
        if (attempt < maxRetries) {
          await new Promise((res) => setTimeout(res, delay));
          delay *= 2;
          continue;
        }
      }
      throw new Error(`HTTP ${response.status}`);
    } catch (err) {
      if (attempt < maxRetries) {
        await new Promise((res) => setTimeout(res, delay));
        delay *= 2;
      } else {
        throw err;
      }
    }
  }
}

async function generateLaunchKitWithGemini(formData) {
  const apiKey = ''; // Provided automatically by runtime environment
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

  const systemPrompt = `You are LaunchChain AI, an elite Web3 brand strategist, copywriter, and go-to-market architect.
Generate a sharp, launch-ready Web3 Launch Kit tailored to the user's project.
Ensure:
- Exactly 3 valuePillars
- Exactly 3 features and 3 faqs
- Exactly 6 domain suggestions across varied TLDs (.xyz, .ai, .io, .eth, .sol, .app)
- Exactly 3 launch phases (Pre-Launch, Launch Day, Growth) with 3-4 concrete tasks each
- Exactly 4 tweets in xThread, punchy and ready to post on X (Twitter)
Match the requested brand tone precisely. Avoid generic fluff.`;

  const userPrompt = `Create a complete Web3 Launch Kit for:
- Project Name: ${formData.projectName}
- Web3 Category: ${formData.category}
- Ecosystem: ${formData.ecosystem}
- Brand Tone: ${formData.tone}
- Core Idea & Value Prop: ${formData.coreIdea}`;

  const payload = {
    contents: [{ parts: [{ text: userPrompt }] }],
    systemInstruction: { parts: [{ text: systemPrompt }] },
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: RESPONSE_SCHEMA
    }
  };

  const response = await fetchWithBackoff(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const result = await response.json();
  const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty response from Gemini API');
  return JSON.parse(text);
}

function generateFallbackKit(formData) {
  const name = formData.projectName.trim() || 'NovaChain';
  const slug = name.toLowerCase().replace(/[^a-z0-9]/g, '') || 'novachain';
  const eco = formData.ecosystem;
  const cat = formData.category;
  const idea = formData.coreIdea.trim();

  return {
    brandPositioning: {
      slogan: `${name}: The faster, smarter ${cat.toLowerCase()} layer built for ${eco}.`,
      elevatorPitch: `${name} is a next-generation ${cat.toLowerCase()} on ${eco} designed to turn complex decentralized workflows into effortless, verifiable experiences. ${idea} Built with a ${formData.tone.toLowerCase()} approach, ${name} bridges the gap between early Web3 innovation and everyday adoption.`,
      targetAudience: `Forward-thinking ${eco} builders, active Web3 early adopters, and crypto-native teams seeking a reliable ${cat.toLowerCase()} with zero friction and transparent on-chain execution.`,
      valuePillars: [
        {
          title: 'On-Chain Clarity & Speed',
          description: `Eliminates bloated UX and slow confirmations by optimizing every interaction natively for ${eco}.`
        },
        {
          title: 'Verifiable by Design',
          description: `Every action, settlement, and state transition is auditable, composable, and secured by decentralized rails.`
        },
        {
          title: 'Built to Scale With Community',
          description: `Designed from day one for open collaboration, ecosystem integrations, and rapid viral distribution.`
        }
      ]
    },
    websiteCopy: {
      heroHeadline: `Ship & Scale ${cat} Experiences on ${eco} Without the Friction`,
      heroSubheadline: `${name} empowers builders and users with a streamlined, decentralized platform—${idea.slice(0, 130)}${idea.length > 130 ? '...' : ''}`,
      primaryCta: `Launch ${name} App`,
      secondaryCta: 'Read the Litepaper',
      features: [
        {
          badge: eco,
          title: 'Native Ecosystem Speed',
          description: `Engineered specifically for ${eco} rails to deliver sub-second responsiveness and ultra-low transaction overhead.`
        },
        {
          badge: 'Composable',
          title: 'Seamless Wallet & Protocol Flow',
          description: `Connect once and interact across your favorite ${cat.toLowerCase()} tools with intuitive, human-readable transaction previews.`
        },
        {
          badge: 'Trustless',
          title: 'Auditable & Open Architecture',
          description: `Transparent smart contracts and modular APIs let developers verify, fork, and integrate ${name} in minutes.`
        }
      ],
      faqs: [
        {
          question: `What makes ${name} different from existing ${cat.toLowerCase()} projects?`,
          answer: `${name} focuses relentlessly on clarity, speed, and real-world usability on ${eco}, removing the technical friction that slows down mainstream Web3 adoption.`
        },
        {
          question: `Which wallets and networks are supported at launch?`,
          answer: `${name} launches with native support for ${eco} wallets and standard Web3 connectors, with multichain expansion on the roadmap.`
        },
        {
          question: `How can builders or community members get early access?`,
          answer: `Join our Discord, follow our X launch updates, and connect your wallet on the testnet portal to claim early contributor status.`
        }
      ]
    },
    domainDirection: {
      domains: [
        { domain: `${slug}.xyz`, tld: '.xyz', reasoning: 'The gold-standard Web3 native TLD—clean, modern, and instantly recognizable to crypto founders.' },
        { domain: `${slug}.ai`, tld: '.ai', reasoning: 'Signals intelligent automation and next-gen technical credibility for AI x Web3 positioning.' },
        { domain: `${slug}.io`, tld: '.io', reasoning: 'Trusted by developer-focused protocols, infrastructure tools, and SaaS-style dApps.' },
        { domain: `${slug}.eth`, tld: '.eth', reasoning: 'Essential ENS identity for treasury transparency, decentralized hosting, and Ethereum credibility.' },
        { domain: `${slug}.sol`, tld: '.sol', reasoning: 'Ideal SNS domain for Solana-native community discovery and wallet-readable branding.' },
        { domain: `use${slug}.app`, tld: '.app', reasoning: 'Action-oriented consumer domain that pairs cleanly with a primary "Launch App" CTA.' }
      ],
      handles: {
        x: `@${slug}HQ`,
        github: `github.com/${slug}-labs`,
        discord: `discord.gg/${slug}`
      }
    },
    launchPlan: {
      phases: [
        {
          phase: 'Phase 1: Pre-Launch',
          timeline: 'Days 1–7',
          objective: 'Build anticipation, lock in brand identity, and seed early alpha testers.',
          tasks: [
            `Secure ${slug}.xyz, @${slug}HQ on X, and publish the minimalist waitlist landing page.`,
            `Share 3 behind-the-scenes product teasers highlighting the core ${eco} workflow.`,
            'Onboard 25–50 founding community testers into Discord for feedback and bug bounties.'
          ]
        },
        {
          phase: 'Phase 2: Launch Day',
          timeline: 'Day 8',
          objective: 'Maximize first-impression clarity and drive immediate hands-on usage.',
          tasks: [
            'Publish the 4-part X launch thread with a 45-second crisp product demo video.',
            `Submit ${name} to DoraHacks, Product Hunt, and ${eco} ecosystem directories.`,
            'Host a live Spaces / Discord demo session walking founders through the live app.'
          ]
        },
        {
          phase: 'Phase 3: Growth & Ecosystem',
          timeline: 'Weeks 2–4',
          objective: 'Convert early curiosity into sticky retention and ecosystem partnerships.',
          tasks: [
            `Partner with 3 complementary ${eco} protocols for co-marketing and integrations.`,
            'Release a public changelog and showcase top community creations every week.',
            'Launch an incentivized referral or contributor badge program to compound organic reach.'
          ]
        }
      ],
      xThread: [
        `1/ Introducing ${name} 🚀\n\nBuilding in Web3 shouldn't feel like fighting your own tools.\n\nWe're launching a new ${cat.toLowerCase()} on ${eco} designed to make decentralized execution fast, clear, and effortless.\n\nHere's what we built & why it matters 🧵👇`,
        `2/ The Problem:\n\nToo many great ${eco} ideas stall between concept and adoption because the UX is noisy and the value prop gets lost in jargon.\n\n${name} strips away the friction so builders and users can focus on what actually matters.`,
        `3/ How ${name} works:\n\n• Built natively for ${eco}\n• Verifiable, transparent architecture\n• Designed for real-world speed and clarity\n\n${idea.slice(0, 140)}${idea.length > 140 ? '...' : ''}`,
        `4/ We're live today.\n\nTry ${name}, explore the docs, and tell us what you want to see next:\n\n🌐 https://${slug}.xyz\n💻 github.com/${slug}-labs\n\nRT & bookmark if you're building on ${eco} ⚡`
      ]
    }
  };
}

// ============================================================================
// MARKDOWN EXPORT BUILDER
// ============================================================================

function buildMarkdownExport(formData, kit) {
  const { brandPositioning: bp, websiteCopy: wc, domainDirection: dd, launchPlan: lp } = kit;
  return `# ${formData.projectName} — LaunchChain AI Launch Kit

**Category:** ${formData.category}  
**Ecosystem:** ${formData.ecosystem}  
**Brand Tone:** ${formData.tone}  

---

## 1. Brand Positioning

**1-Line Slogan:**  
> ${bp.slogan}

**Elevator Pitch:**  
${bp.elevatorPitch}

**Target Audience:**  
${bp.targetAudience}

### Core Value Pillars
${bp.valuePillars.map((p, i) => `${i + 1}. **${p.title}** — ${p.description}`).join('\n')}

---

## 2. Website Copy

**Hero Headline:** ${wc.heroHeadline}  
**Hero Subheadline:** ${wc.heroSubheadline}  
**Primary CTA:** \`${wc.primaryCta}\` | **Secondary CTA:** \`${wc.secondaryCta}\`

### Feature Cards
${wc.features.map((f) => `- **[${f.badge}] ${f.title}:** ${f.description}`).join('\n')}

### FAQ
${wc.faqs.map((faq) => `**Q: ${faq.question}**\nA: ${faq.answer}\n`).join('\n')}

---

## 3. Domain & Handle Direction

### Curated Domains
${dd.domains.map((d) => `- **${d.domain}** (${d.tld}) — ${d.reasoning}`).join('\n')}

### Social & Dev Handles
- **X (Twitter):** ${dd.handles.x}
- **GitHub:** ${dd.handles.github}
- **Discord:** ${dd.handles.discord}

---

## 4. Launch Plan & X Thread

### 3-Phase Launch Roadmap
${lp.phases
  .map(
    (ph) => `#### ${ph.phase} (${ph.timeline})
*Objective:* ${ph.objective}
${ph.tasks.map((t) => `- [ ] ${t}`).join('\n')}`
  )
  .join('\n\n')}

### Ready-to-Post X Launch Thread
${lp.xThread.map((tweet, i) => `**Tweet ${i + 1}:**\n${tweet}`).join('\n\n---\n\n')}

---
*Generated with LaunchChain AI — Web3 Launch Assistant*
`;
}

// ============================================================================
// REUSABLE UI HELPERS
// ============================================================================

function CopyButton({ text, label = 'Copy', onCopied, className = '' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    if (onCopied) onCopied();
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all border ${
        copied
          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
          : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'
      } ${className}`}
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      <span>{copied ? 'Copied' : label}</span>
    </button>
  );
}

// ============================================================================
// TAB COMPONENTS
// ============================================================================

function BrandPositioningTab({ data, onCopied }) {
  return (
    <div className="space-y-6">
      {/* 1-Line Slogan */}
      <div className="rounded-2xl bg-gradient-to-br from-cyan-500/10 via-[#0d1528] to-purple-500/10 border border-cyan-500/25 p-6 relative overflow-hidden">
        <div className="flex items-start justify-between gap-4 mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
            1-Line Slogan
          </span>
          <CopyButton text={data.slogan} onCopied={onCopied} />
        </div>
        <p className="text-xl sm:text-2xl font-bold text-white leading-snug tracking-tight">
          “{data.slogan}”
        </p>
      </div>

      {/* Elevator Pitch & Target Audience */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 rounded-2xl bg-[#0b1121]/90 border border-white/10 p-6">
          <div className="flex items-center justify-between gap-3 mb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Refined Elevator Pitch
            </h3>
            <CopyButton text={data.elevatorPitch} onCopied={onCopied} />
          </div>
          <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
            {data.elevatorPitch}
          </p>
        </div>

        <div className="rounded-2xl bg-[#0b1121]/90 border border-white/10 p-6">
          <div className="flex items-center justify-between gap-3 mb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-purple-400" />
              Target Audience
            </h3>
            <CopyButton text={data.targetAudience} onCopied={onCopied} />
          </div>
          <p className="text-slate-300 leading-relaxed text-sm">
            {data.targetAudience}
          </p>
        </div>
      </div>

      {/* 3 Core Value Pillars */}
      <div>
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">
          Core Value Pillars
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.valuePillars.map((pillar, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#0b1121]/80 border border-white/10 p-5 hover:border-cyan-500/30 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center text-xs font-bold text-cyan-300">
                    0{idx + 1}
                  </span>
                  <CopyButton
                    text={`${pillar.title}: ${pillar.description}`}
                    label="Copy"
                    onCopied={onCopied}
                  />
                </div>
                <h4 className="text-base font-semibold text-white mb-2">{pillar.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{pillar.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WebsiteCopyTab({ data, onCopied }) {
  const heroBlockText = `${data.heroHeadline}\n\n${data.heroSubheadline}\n\nPrimary CTA: ${data.primaryCta}\nSecondary CTA: ${data.secondaryCta}`;

  return (
    <div className="space-y-6">
      {/* Hero Section Copy */}
      <div className="rounded-2xl bg-[#0b1121]/90 border border-white/10 p-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
            Hero Section Copy
          </span>
          <CopyButton text={heroBlockText} label="Copy Hero" onCopied={onCopied} />
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 leading-tight">
          {data.heroHeadline}
        </h3>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
          {data.heroSubheadline}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-semibold shadow-lg shadow-cyan-500/15">
            Primary CTA: {data.primaryCta}
          </div>
          <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/15 text-slate-200 text-xs font-semibold">
            Secondary CTA: {data.secondaryCta}
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div>
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">
          Feature Cards
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.features.map((feat, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#0b1121]/80 border border-white/10 p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-purple-500/15 text-purple-300 border border-purple-500/25">
                    {feat.badge}
                  </span>
                  <CopyButton
                    text={`${feat.title}\n${feat.description}`}
                    onCopied={onCopied}
                  />
                </div>
                <h4 className="text-base font-semibold text-white mb-2">{feat.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{feat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="rounded-2xl bg-[#0b1121]/90 border border-white/10 p-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
            Frequently Asked Questions
          </h3>
          <CopyButton
            text={data.faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join('\n\n')}
            label="Copy All FAQs"
            onCopied={onCopied}
          />
        </div>
        <div className="space-y-4">
          {data.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-white/[0.03] border border-white/10 p-4"
            >
              <div className="flex items-start justify-between gap-3 mb-1.5">
                <h4 className="text-sm font-semibold text-white">{faq.question}</h4>
                <CopyButton text={`${faq.question}\n${faq.answer}`} onCopied={onCopied} />
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LivePreviewTab({ formData, data }) {
  const featureIcons = [Zap, Shield, Cpu];

  return (
    <div className="rounded-2xl border border-white/15 bg-[#050811] overflow-hidden shadow-2xl">
      {/* Browser Chrome Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0b1121] border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="px-3 py-1 rounded-md bg-black/40 border border-white/10 text-[11px] text-slate-400 font-mono truncate max-w-[220px] sm:max-w-xs">
          https://{formData.projectName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'yourproject'}.xyz
        </div>
        <span className="text-[11px] text-cyan-400 font-medium hidden sm:inline">
          Live Preview
        </span>
      </div>

      {/* Simulated Landing Page */}
      <div className="relative p-6 sm:p-10 bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.14),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(168,85,247,0.12),_transparent_50%)]">
        {/* Mini Navbar */}
        <div className="flex items-center justify-between pb-8 mb-8 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-xs font-black text-slate-950">
              {(formData.projectName || 'L')[0].toUpperCase()}
            </div>
            <span className="font-bold text-white tracking-tight">{formData.projectName}</span>
          </div>
          <div className="hidden sm:flex items-center gap-5 text-xs text-slate-400">
            <span>Features</span>
            <span>Ecosystem</span>
            <span>Docs</span>
            <span>FAQ</span>
          </div>
          <button
            type="button"
            className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition"
          >
            {data.primaryCta}
          </button>
        </div>

        {/* Mini Hero */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-medium mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Built on {formData.ecosystem} • {formData.category}
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
            {data.heroHeadline}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-7">
            {data.heroSubheadline}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/20 inline-flex items-center gap-1.5"
            >
              {data.primaryCta}
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white font-semibold text-sm hover:bg-white/10 transition"
            >
              {data.secondaryCta}
            </button>
          </div>
        </div>

        {/* Mini Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {data.features.map((feat, idx) => {
            const IconComp = featureIcons[idx % featureIcons.length];
            return (
              <div
                key={idx}
                className="rounded-xl bg-[#0b1121]/85 border border-white/10 p-5 backdrop-blur-md"
              >
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center text-cyan-300 mb-3">
                  <IconComp className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-white mb-1.5">{feat.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{feat.description}</p>
              </div>
            );
          })}
        </div>

        {/* Mini Footer */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} {formData.projectName}. All rights reserved.</span>
          <span>Powered by {formData.ecosystem}</span>
        </div>
      </div>
    </div>
  );
}

function DomainDirectionTab({ data, onCopied }) {
  return (
    <div className="space-y-6">
      {/* Handles Bar */}
      <div className="rounded-2xl bg-[#0b1121]/90 border border-white/10 p-6">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-4">
          Recommended Social & Developer Handles
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'X (Twitter)', value: data.handles.x, icon: Share2 },
            { label: 'GitHub Org', value: data.handles.github, icon: Terminal },
            { label: 'Discord Community', value: data.handles.discord, icon: MessageSquare }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-400 flex items-center gap-1.5 mb-1">
                    <Icon className="w-3.5 h-3.5 text-cyan-400" />
                    {item.label}
                  </div>
                  <div className="text-sm font-mono font-semibold text-white truncate">
                    {item.value}
                  </div>
                </div>
                <CopyButton text={item.value} label="" onCopied={onCopied} />
              </div>
            );
          })}
        </div>
      </div>

      {/* 6 Curated Domains */}
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-3">
          Curated Domain Suggestions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.domains.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#0b1121]/85 border border-white/10 p-5 hover:border-purple-500/35 transition-colors flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="px-2 py-0.5 rounded-md text-xs font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/25">
                    {item.tld}
                  </span>
                  <span className="text-base font-bold text-white font-mono truncate">
                    {item.domain}
                  </span>
                </div>
                <CopyButton text={item.domain} onCopied={onCopied} />
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {item.reasoning}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LaunchPlanTab({ data, onCopied }) {
  const fullThread = data.xThread.join('\n\n---\n\n');

  return (
    <div className="space-y-6">
      {/* 3-Phase Roadmap */}
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-3">
          3-Phase Launch Roadmap
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {data.phases.map((phase, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#0b1121]/90 border border-white/10 p-5 flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                  {phase.phase}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/5 border border-white/10 text-slate-300">
                  {phase.timeline}
                </span>
              </div>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">{phase.objective}</p>
              <ul className="space-y-2.5 mt-auto">
                {phase.tasks.map((task, tIdx) => (
                  <li key={tIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Ready-to-Post 4-Tweet X Thread */}
      <div className="rounded-2xl bg-[#0b1121]/90 border border-white/10 p-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Ready-to-Post X Launch Thread
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              4-part launch thread formatted for maximum clarity and engagement
            </p>
          </div>
          <CopyButton text={fullThread} label="Copy Full Thread" onCopied={onCopied} />
        </div>

        <div className="space-y-3">
          {data.xThread.map((tweet, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-white/[0.03] border border-white/10 p-4 hover:border-cyan-500/30 transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-mono font-semibold text-cyan-400">
                  Tweet {idx + 1} / {data.xThread.length}
                </span>
                <CopyButton text={tweet} label="Copy Tweet" onCopied={onCopied} />
              </div>
              <p className="text-sm text-slate-200 whitespace-pre-line leading-relaxed">
                {tweet}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [formData, setFormData] = useState({
    projectName: '',
    category: 'DeFi Protocol',
    ecosystem: 'Multichain',
    tone: 'Technical & Institutional',
    coreIdea: ''
  });

  const [launchKit, setLaunchKit] = useState(null);
  const [activeTab, setActiveTab] = useState('positioning');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStepIdx, setLoadingStepIdx] = useState(0);
  const [formError, setFormError] = useState('');
  const [toast, setToast] = useState('');
  const [mobileFormOpen, setMobileFormOpen] = useState(true);
  const [usedFallback, setUsedFallback] = useState(false);

  // Cycle animated loading messages while generating
  useEffect(() => {
    if (!isLoading) return;
    setLoadingStepIdx(0);
    const interval = setInterval(() => {
      setLoadingStepIdx((prev) => (prev + 1) % LOADING_STEPS.length);
    }, 1600);
    return () => clearInterval(interval);
  }, [isLoading]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  const applyExample = (example) => {
    setFormData({
      projectName: example.projectName,
      category: example.category,
      ecosystem: example.ecosystem,
      tone: example.tone,
      coreIdea: example.coreIdea
    });
    setFormError('');
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!formData.projectName.trim() || !formData.coreIdea.trim()) {
      setFormError('Please enter both a Project Name and your Core Idea to generate a Launch Kit.');
      return;
    }

    setFormError('');
    setIsLoading(true);
    setUsedFallback(false);

    try {
      const result = await generateLaunchKitWithGemini(formData);
      setLaunchKit(result);
      setActiveTab('positioning');
      setMobileFormOpen(false);
      showToast('Launch Kit generated!');
    } catch {
      // Seamless fallback so demos never break
      const fallback = generateFallbackKit(formData);
      setLaunchKit(fallback);
      setUsedFallback(true);
      setActiveTab('positioning');
      setMobileFormOpen(false);
      showToast('Launch Kit generated!');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportMarkdown = () => {
    if (!launchKit) return;
    const md = buildMarkdownExport(formData, launchKit);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${formData.projectName.toLowerCase().replace(/[^a-z0-9]/g, '-') || 'launchchain'}_LAUNCH_KIT.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Exported LAUNCH_KIT.md');
  };

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 relative overflow-x-hidden">
      {/* Subtle Futuristic Grid + Radial Glow Background */}
      <div
        className="pointer-events-none fixed inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 10%, rgba(34, 211, 238, 0.16), transparent 35%), radial-gradient(circle at 85% 20%, rgba(168, 85, 247, 0.16), transparent 35%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 100% 100%, 42px 42px, 42px 42px'
        }}
      />

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#060913]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <LaunchChainLogo className="w-9 h-9 shrink-0" />
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r from-white via-cyan-100 to-purple-200 bg-clip-text text-transparent">
                LaunchChain AI
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
                Web3 Launch Assistant
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {launchKit && (
              <button
                type="button"
                onClick={handleExportMarkdown}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 hover:from-cyan-500/30 hover:to-purple-500/30 border border-cyan-400/30 text-xs sm:text-sm font-semibold text-white transition-all shadow-lg shadow-cyan-500/10"
              >
                <Download className="w-4 h-4 text-cyan-300" />
                <span className="hidden sm:inline">Export Kit (.md)</span>
                <span className="sm:hidden">.md</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT SIDEBAR: Guided Concept Intake Panel */}
          <aside className="lg:col-span-4 rounded-2xl bg-[#0b1121]/85 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden">
            {/* Mobile Collapsible Header */}
            <div
              className="p-5 border-b border-white/10 flex items-center justify-between cursor-pointer lg:cursor-default"
              onClick={() => setMobileFormOpen((o) => !o)}
            >
              <div>
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Wand2 className="w-4 h-4 text-cyan-400" />
                  Guided Concept Intake
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Turn your Web3 idea into a launch-ready presence
                </p>
              </div>
              <button
                type="button"
                className="lg:hidden p-1.5 rounded-lg bg-white/5 text-slate-300"
                aria-label="Toggle form"
              >
                {mobileFormOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>

            <div className={`${mobileFormOpen ? 'block' : 'hidden'} lg:block p-5 space-y-5`}>
              {/* Quick-Fill Examples */}
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Try an Example
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {EXAMPLES.map((ex) => (
                    <button
                      key={ex.label}
                      type="button"
                      onClick={() => applyExample(ex)}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white/5 hover:bg-cyan-500/15 text-slate-300 hover:text-cyan-200 border border-white/10 hover:border-cyan-500/30 transition-all"
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleGenerate} className="space-y-4">
                {/* Project Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Project Name
                  </label>
                  <input
                    type="text"
                    value={formData.projectName}
                    onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                    placeholder="e.g., VeilNet, SynthBazaar, PulseGuild"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#060913]/90 border border-white/10 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 outline-none text-sm text-white placeholder-slate-500 transition"
                  />
                </div>

                {/* Web3 Category Pills */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Web3 Category
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {CATEGORIES.map((cat) => {
                      const active = formData.category === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setFormData({ ...formData, category: cat })}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                            active
                              ? 'bg-gradient-to-r from-cyan-500/25 to-purple-500/25 text-white border-cyan-400/50 shadow-sm'
                              : 'bg-white/[0.03] text-slate-400 border-white/10 hover:text-slate-200 hover:bg-white/5'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Ecosystem Selector */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Target Ecosystem
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {ECOSYSTEMS.map((eco) => {
                      const active = formData.ecosystem === eco;
                      return (
                        <button
                          key={eco}
                          type="button"
                          onClick={() => setFormData({ ...formData, ecosystem: eco })}
                          className={`py-2 px-2 rounded-lg text-xs font-medium transition-all border text-center ${
                            active
                              ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50'
                              : 'bg-white/[0.03] text-slate-400 border-white/10 hover:text-slate-200'
                          }`}
                        >
                          {eco}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Core Idea & Value Prop */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Core Idea & Value Proposition
                  </label>
                  <textarea
                    rows={4}
                    value={formData.coreIdea}
                    onChange={(e) => setFormData({ ...formData, coreIdea: e.target.value })}
                    placeholder="Describe what you're building, who it's for, and the core problem it solves..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#060913]/90 border border-white/10 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 outline-none text-sm text-white placeholder-slate-500 resize-none transition"
                  />
                </div>

                {/* Brand Tone Selector */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Brand Tone
                  </label>
                  <div className="space-y-1.5">
                    {TONES.map((tone) => {
                      const active = formData.tone === tone.id;
                      return (
                        <button
                          key={tone.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, tone: tone.id })}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-all flex items-center justify-between ${
                            active
                              ? 'bg-gradient-to-r from-cyan-500/15 to-purple-500/15 border-purple-400/50 text-white'
                              : 'bg-white/[0.02] border-white/10 text-slate-400 hover:bg-white/5'
                          }`}
                        >
                          <div>
                            <div className="text-xs font-semibold text-inherit">{tone.label}</div>
                            <div className="text-[11px] text-slate-500">{tone.desc}</div>
                          </div>
                          <span
                            className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                              active ? 'border-cyan-400 bg-cyan-400' : 'border-slate-600'
                            }`}
                          >
                            {active && <span className="w-1.5 h-1.5 rounded-full bg-slate-950" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {formError && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
                    {formError}
                  </div>
                )}

                {/* Primary Generate Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 hover:brightness-110 disabled:opacity-60 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                      <span>Generating Launch Kit...</span>
                    </>
                  ) : (
                    <>
                      <Rocket className="w-4 h-4" />
                      <span>Generate Launch Kit</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </aside>

          {/* RIGHT WORKSPACE: Launch-Ready Output Dashboard */}
          <section className="lg:col-span-8 min-w-0">
            {isLoading ? (
              <div className="rounded-2xl bg-[#0b1121]/85 backdrop-blur-xl border border-white/10 p-10 sm:p-16 text-center flex flex-col items-center justify-center min-h-[500px]">
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-purple-500/20 border border-cyan-400/40 flex items-center justify-center animate-pulse">
                    <Sparkles className="w-8 h-8 text-cyan-300" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Building Your Launch Kit
                </h3>
                <p className="text-sm text-cyan-300 font-medium mb-6 min-h-[20px]">
                  {LOADING_STEPS[loadingStepIdx]}
                </p>
                <div className="w-full max-w-xs h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-700"
                    style={{ width: `${((loadingStepIdx + 1) / LOADING_STEPS.length) * 100}%` }}
                  />
                </div>
              </div>
            ) : !launchKit ? (
              <div className="rounded-2xl bg-[#0b1121]/75 backdrop-blur-xl border border-white/10 p-8 sm:p-14 text-center flex flex-col items-center justify-center min-h-[520px]">
                <LaunchChainLogo className="w-16 h-16 mb-5 opacity-95" />
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">
                  Ship Your First Impression in Minutes
                </h2>
                <p className="text-slate-400 text-sm sm:text-base max-w-lg leading-relaxed mb-8">
                  Enter your Web3 concept on the left—or click a quick-fill example—to generate
                  brand positioning, website copy, a live landing page preview, curated domains,
                  and a ready-to-post X launch thread.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl text-left">
                  {[
                    { title: 'Brand & Copy', desc: 'Slogan, pitch, hero copy, features & FAQs.' },
                    { title: 'Live Preview', desc: 'Instant miniature Web3 landing page preview.' },
                    { title: 'Go-To-Market', desc: 'Domains, handles, 3-phase plan & X thread.' }
                  ].map((card) => (
                    <div
                      key={card.title}
                      className="rounded-xl bg-white/[0.03] border border-white/10 p-4"
                    >
                      <div className="text-xs font-bold text-cyan-300 mb-1">{card.title}</div>
                      <div className="text-xs text-slate-400 leading-relaxed">{card.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                {/* Workspace Header & Tab Bar */}
                <div className="rounded-2xl bg-[#0b1121]/85 backdrop-blur-xl border border-white/10 p-2">
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                    {TABS.map((tab) => {
                      const Icon = tab.icon;
                      const active = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                            active
                              ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-white border border-cyan-400/40 shadow-sm'
                              : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${active ? 'text-cyan-300' : 'text-slate-500'}`} />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Tab Content */}
                <div>
                  {activeTab === 'positioning' && (
                    <BrandPositioningTab
                      data={launchKit.brandPositioning}
                      onCopied={() => showToast('Copied to clipboard')}
                    />
                  )}
                  {activeTab === 'copy' && (
                    <WebsiteCopyTab
                      data={launchKit.websiteCopy}
                      onCopied={() => showToast('Copied to clipboard')}
                    />
                  )}
                  {activeTab === 'preview' && (
                    <LivePreviewTab formData={formData} data={launchKit.websiteCopy} />
                  )}
                  {activeTab === 'domains' && (
                    <DomainDirectionTab
                      data={launchKit.domainDirection}
                      onCopied={() => showToast('Copied to clipboard')}
                    />
                  )}
                  {activeTab === 'launch' && (
                    <LaunchPlanTab
                      data={launchKit.launchPlan}
                      onCopied={() => showToast('Copied to clipboard')}
                    />
                  )}
                </div>

                {usedFallback && (
                  <p className="text-[11px] text-slate-500 text-right">
                    Generated via local Web3 strategy engine (offline fallback mode).
                  </p>
                )}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Floating Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-[#0d1528] border border-cyan-400/40 text-xs font-semibold text-cyan-200 shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}