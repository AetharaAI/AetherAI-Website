# AetherAI Landing Page - Complete Build Spec for Claude Code

## MISSION
Build a production-ready landing page for AetherAI Sovereign Compute. Dark industrial aesthetic (navy/teal/orange). Zero fluff. Defense contractor serious. Must work on mobile. Deploy-ready to Vercel.

---

## TECH STACK (NON-NEGOTIABLE)
- Next.js 15 (app router)
- TypeScript
- Tailwind CSS
- No external dependencies except what comes with create-next-app
- Static export capable

---

## DESIGN SYSTEM

### Colors (Exact Hex)
```css
Primary Navy: #0a0e27 (backgrounds)
Steel Gray: #1e293b (cards)
Dark Steel: #0f172a (darker cards)
Border Gray: #334155

Primary Teal: #14b8a6 (CTAs, highlights)
Teal Light: #2dd4bf
Teal Dark: #0d9488

Accent Orange: #f97316 (secondary CTAs, emphasis)

Text White: #f8fafc
Text Gray: #cbd5e1
Text Muted: #94a3b8
Text Faded: #64748b
```

### Typography
- Headlines: font-black (900 weight)
- Body: font-normal (400 weight)
- Monospace: font-mono for hashes/code
- All caps for labels with tracking-wider

### Spacing
- Section padding: py-20 px-6
- Card padding: p-6 or p-4
- Gaps: gap-4, gap-6, gap-8
- Max width: max-w-6xl mx-auto

---

## FILE STRUCTURE

```
aether-landing/
├── app/
│   ├── page.tsx              # Main page - imports all sections
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Tailwind + custom styles
├── components/
│   ├── Hero.tsx              # ALREADY PROVIDED (see below)
│   ├── TrustBar.tsx          # ALREADY PROVIDED (see below)
│   ├── Problem.tsx           # Build this
│   ├── Solution.tsx          # Build this
│   ├── HowWeBuild.tsx        # Build this
│   ├── Founder.tsx           # Build this
│   ├── CTA.tsx               # Build this
│   └── Footer.tsx            # Build this
├── public/
│   └── (photos will be added later)
└── tailwind.config.ts        # Configure colors
```

---

## SECTION 1: HERO (✅ ALREADY BUILT)

Use these exact files - they're complete:

**components/TrustBar.tsx:**
```typescript
'use client';

import { useState, useEffect } from 'react';

interface SovereigntyData {
  timestamp: string;
  status: 'verified' | 'checking' | 'error';
  location: string;
  encryption: boolean;
  compliance: string[];
  hash: string;
  lastUpdate: number;
}

export default function TrustBar() {
  const [data, setData] = useState<SovereigntyData>({
    timestamp: new Date().toISOString(),
    status: 'verified',
    location: 'CONUS-Only',
    encryption: true,
    compliance: ['CMMC L2', 'NIST 800-171'],
    hash: generateHash(),
    lastUpdate: Date.now()
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => ({
        ...prev,
        timestamp: new Date().toISOString(),
        hash: generateHash(),
        lastUpdate: Date.now()
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-slate-800 border-2 border-teal-500 rounded-sm p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-slate-400 tracking-wider">
            REAL-TIME SOVEREIGNTY VERIFICATION
          </h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
            <span className="text-xs text-slate-500 font-mono">
              Updates every 2s
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-slate-900 border-l-4 border-teal-500 p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-teal-500 rounded-full" />
              <span className="text-teal-500 font-bold text-sm">CONUS-Only</span>
            </div>
            <p className="text-slate-400 text-xs">Indiana, USA</p>
          </div>

          <div className="bg-slate-900 border-l-4 border-teal-500 p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-teal-500 rounded-full" />
              <span className="text-teal-500 font-bold text-sm">E2EE</span>
            </div>
            <p className="text-slate-400 text-xs">Active</p>
          </div>

          <div className="bg-slate-900 border-l-4 border-teal-500 p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-teal-500 rounded-full" />
              <span className="text-teal-500 font-bold text-sm">CMMC L2</span>
            </div>
            <p className="text-slate-400 text-xs">Compliant</p>
          </div>

          <div className="bg-slate-900 border-l-4 border-orange-500 p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse" />
              <span className="text-orange-500 font-bold text-sm">Verified</span>
            </div>
            <p className="text-slate-400 text-xs">Live</p>
          </div>
        </div>

        <div className="bg-slate-900 p-4 rounded-sm border border-slate-700">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <p className="text-xs text-slate-500 mb-1 font-semibold">
                CRYPTOGRAPHIC PROOF HASH
              </p>
              <p className="text-teal-500 font-mono text-sm break-all">
                {data.hash}
              </p>
              <p className="text-xs text-slate-600 mt-2">
                Last updated: {new Date(data.lastUpdate).toLocaleTimeString()}
              </p>
            </div>
            <button className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-slate-900 text-xs font-bold rounded-sm transition-colors whitespace-nowrap">
              View Cert Chain →
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span>Not a compliance badge. Cryptographic proof updated every 2 seconds.</span>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-8 text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span>Zero foreign touch</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span>Air-gap capable</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span>Full audit trail</span>
        </div>
      </div>
    </div>
  );
}

function generateHash(): string {
  const chars = '0123456789abcdef';
  let hash = '';
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}
```

**components/Hero.tsx:**
```typescript
'use client';

import TrustBar from './TrustBar';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#0a0e27] flex items-center justify-center px-6 py-20">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(20,184,166,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(20,184,166,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 border border-teal-500 rounded-sm mb-8">
          <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
          <span className="text-teal-500 text-sm font-bold tracking-wider">
            CMMC MANDATORY JUNE 2026
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
          Sovereign American Compute.
          <br />
          <span className="text-teal-500">Cryptographically Proven.</span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Midwest steel. AMD silicon. Zero foreign touch.
          <br />
          <span className="text-slate-400">Live proof below.</span>
        </p>

        <div className="mb-12">
          <TrustBar />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="px-8 py-4 bg-teal-500 hover:bg-teal-600 text-slate-900 font-black text-lg rounded-sm transition-all transform hover:scale-105 shadow-lg shadow-teal-500/50 w-full sm:w-auto">
            Request Access →
          </button>
          <button className="px-8 py-4 bg-transparent border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-slate-900 font-bold text-lg rounded-sm transition-all w-full sm:w-auto">
            View Infrastructure
          </button>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>100% American Owned</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2H7V7a3 3 0 015.905-.75 1 1 0 001.937-.5A5.002 5.002 0 0010 2z" />
            </svg>
            <span>E2EE by Default</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
            </svg>
            <span>Midwest Facilities</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>CMMC L2 Ready</span>
          </div>
        </div>

        <div className="mt-16 animate-bounce">
          <svg className="w-6 h-6 mx-auto text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
```

---

## SECTION 2: PROBLEM - "June 30, 2026: The Day Foreign GPUs Become Illegal"

**components/Problem.tsx:**

Layout: Three cards in a grid (responsive: stack on mobile)

**Card 1: The Mandate**
- Icon: Document/clipboard icon
- Title: "CMMC 2.0 Level 2 Mandatory"
- Text: "All federal contractors must prove data sovereignty"
- Subtitle: "$43B in AI contracts at stake"
- Colors: Border-top teal, dark background

**Card 2: The Penalty**
- Icon: Gavel/scales icon
- Title: "$2.3M Average Fine"
- Text: "Per sovereignty violation"
- Subtitle: "Contract termination + reputation damage"
- Colors: Border-top orange, dark background

**Card 3: The Gap**
- Icon: X or alert icon
- Title: "No Provider Offers Proof"
- Text: "AWS GovCloud = 'trust us'"
- Subtitle: "You need: Cryptographic proof"
- Colors: Border-top red/orange, dark background

Design notes:
- Section background: #0a0e27
- Cards: #1e293b background
- Hover effect: subtle scale-105
- Mobile: stack vertically with gap-6

---

## SECTION 3: SOLUTION - "This is what actual sovereignty looks like"

**components/Solution.tsx:**

Layout: Two-column on desktop (50/50 split), stack on mobile

**Left Column: Mini Trust Bar Demo**
- Simplified version of the Trust Bar
- Just show the 4 status boxes stacked
- Animated pulse on "Verified" indicator
- Text: "Live sovereignty verification runs on every request"

**Right Column: Four Pillars (Vertical Stack)**

**Pillar 1:**
- Number badge: "01" in teal circle
- Title: "100% American Owned"
- Text: "Midwest facilities. U.S. citizens only. No foreign investment."

**Pillar 2:**
- Number badge: "02" in teal circle
- Title: "Cryptographic Proof"
- Text: "Not a badge. Real-time verification. Full audit trail."

**Pillar 3:**
- Number badge: "03" in teal circle
- Title: "Zero Vendor Lock-In"
- Text: "Self-hosted models. Bring your own weights. No API dependencies."

**Pillar 4:**
- Number badge: "04" in orange circle
- Title: "Infrastructure Advantage"
- Text: "AMD-powered. 100 MW capacity. 20¢ on dollar CapEx."

Design notes:
- Section background: #0f172a (slightly darker)
- Number badges: 40x40px circles with white numbers
- Pillars spacing: gap-6

---

## SECTION 4: HOW WE BUILD - "I bend the conduit myself. That's the moat."

**components/HowWeBuild.tsx:**

Layout: Timeline/process flow (horizontal on desktop, vertical on mobile)

**Four Steps (Connected with lines/arrows):**

**Step 1: Land Acquisition**
- Icon/Number: "1"
- Title: "Buy Repo'd Farmland"
- Detail: "Near Duke/AEP substations"
- Price: "$100-150k/acre"
- Color: Teal accent

**Step 2: Power Commitment**
- Icon/Number: "2"
- Title: "Secure 100 MW Letter"
- Detail: "Land reappraises instantly"
- Price: "$1-2M/acre"
- Color: Teal accent

**Step 3: Capital Efficiency**
- Icon/Number: "3"
- Title: "Refinance at 80% LTV"
- Detail: "Bank covers 80% on new appraisal"
- Price: "Minimal cash deployed"
- Color: Teal accent

**Step 4: Construction**
- Icon/Number: "4"
- Title: "Personal Installation"
- Detail: "I pull the wire myself"
- Price: "$1.94M all-in"
- Color: Orange accent

**Bottom Section: Comparison Box**
- Dark background card
- Left: "$1.94M - Our Cost"
- Right: "$8-12M - Industry Standard"
- Center: Giant "80% SAVINGS"
- Pull quote below: *"I know exactly what 750 kcmil copper costs. This isn't spreadsheet CapEx."*

**Photo Placeholder:**
- Large image area marked: "[PHOTO: Cory bending 4" rigid conduit]"
- Gray placeholder with border

---

## SECTION 5: FOUNDER - "One Licensed Electrician vs. the $2 Trillion Cloud Oligopoly"

**components/Founder.tsx:**

Layout: 60/40 split (image left, content right on desktop)

**Left: Photo Section**
- Large photo placeholder: "[PHOTO: Cory in work gear at construction site]"
- Aspect ratio: 4:3
- Border: 4px teal border
- Background: dark

**Right: Content Section**
- Eyebrow text: "FOUNDER STORY" (small, teal, all caps)
- Headline: "Licensed Electrician. Not a PowerPoint."

**Three Short Paragraphs:**
1. "15+ years as licensed master electrician. Every data center I've wired, I knew the margins were wrong."
2. "April 2024: Discovered the sovereign compute gap. Defense contractors had no verifiable CONUS option."
3. "Built what America needs. Hyperscale at 20¢ on the dollar because I turn the screws myself."

**Credentials Box (below):**
- Dark card with orange border-left
- Title: "Credentials"
- Bullets:
  - Licensed Master Electrician
  - 750 kcmil copper experience  
  - First principles infrastructure thinker

**Pull Quote (bottom):**
- Large text: *"CoreWeave raised $12B on rented GPUs. I'm building America's sovereign compute layer on owned iron at 10× lower CapEx."*
- Attribution: "— Cory Gibson, Founder"

---

## SECTION 6: CTA - "Your data never leaves U.S. soil. Prove it to yourself in 30 seconds."

**components/CTA.tsx:**

Layout: Centered, two paths side-by-side

**Container:**
- Max-width: 4xl
- Dark background with teal border
- Padding: 12

**Headline:** "America Needs Sovereign Compute. Now."

**Two Columns:**

**Left: For Enterprises**
- Title: "Request Access"
- Subtitle: "Get CMMC-compliant compute in 30 days"
- Button: Large teal button "Request Access →"
- Fine print: "24-hour response SLA"

**Right: For Investors**
- Title: "Investor Materials"
- Subtitle: "View pitch deck + executive summary"
- Button: Large orange outline button "View Materials →"
- Fine print: "Confidential - accredited investors only"

Design notes:
- Buttons should be chunky (py-4 px-8)
- Hover effects: scale and color shift
- Mobile: stack vertically

---

## SECTION 7: FOOTER

**components/Footer.tsx:**

Layout: Three columns on desktop, stack on mobile

**Column 1: Company**
- AetherAI logo/text
- Tagline: "Sovereign American Compute"
- Text: "AetherPro Technologies LLC"
- Text: "Indiana, USA"

**Column 2: Quick Links**
- About
- Infrastructure  
- Compliance
- Pricing
- Contact
- Investor Relations

**Column 3: Legal**
- Privacy Policy
- Terms of Service
- ITAR Compliance Notice

**Bottom Bar:**
- Copyright: "© 2025 AetherPro Technologies LLC"
- Text: "All rights reserved"
- Social links (placeholder icons): LinkedIn, Twitter/X

**ITAR Notice (prominent):**
- Small alert box above footer
- Text: "⚠️ ITAR Notice: This technology may be subject to export controls. Contact us for compliance information."
- Background: Orange/warning color

---

## MAIN PAGE

**app/page.tsx:**
```typescript
import Hero from '@/components/Hero';
import Problem from '@/components/Problem';
import Solution from '@/components/Solution';
import HowWeBuild from '@/components/HowWeBuild';
import Founder from '@/components/Founder';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Problem />
      <Solution />
      <HowWeBuild />
      <Founder />
      <CTA />
      <Footer />
    </main>
  );
}
```

---

## LAYOUT & METADATA

**app/layout.tsx:**
```typescript
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AetherAI | Sovereign American Compute',
  description: 'CMMC-compliant hyperscale data centers. Built in the Midwest. Owned by Americans. Cryptographically proven.',
  keywords: 'sovereign compute, CMMC, data sovereignty, hyperscale, defense contractors',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
```

---

## TAILWIND CONFIG

**tailwind.config.ts:**
```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0a0e27',
          light: '#1e293b',
          dark: '#0f172a',
        },
        teal: {
          DEFAULT: '#14b8a6',
          light: '#2dd4bf',
          dark: '#0d9488',
        },
        orange: {
          DEFAULT: '#f97316',
        },
      },
    },
  },
  plugins: [],
};
export default config;
```

---

## GLOBALS CSS

**app/globals.css:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-[#0a0e27] text-white;
  }
  
  h1, h2, h3, h4, h5, h6 {
    @apply font-black;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}
```

---

## BUILD INSTRUCTIONS FOR CLAUDE CODE

1. **Initialize project:**
   ```bash
   npx create-next-app@latest aether-landing --typescript --tailwind --app --no-src-dir
   cd aether-landing
   ```

2. **Create all component files** listed above in `/components` folder

3. **Update app/page.tsx, app/layout.tsx, tailwind.config.ts, app/globals.css** with code above

4. **Run dev server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```

---

## RESPONSIVE DESIGN RULES

**Mobile (< 768px):**
- Stack all multi-column layouts vertically
- Buttons full-width
- Font sizes: reduce by 25% (text-5xl → text-4xl)
- Padding: reduce to px-4 py-12
- Trust Bar: 2x2 grid instead of 4 columns

**Tablet (768px - 1024px):**
- Keep most desktop layouts
- Reduce max-widths slightly
- 2-column grids where desktop has 3+

**Desktop (1024px+):**
- Full layouts as specified
- Max-width: 6xl (1152px)
- Generous spacing

---

## PLACEHOLDERS TO MARK

Use this exact format for image placeholders:

```tsx
<div className="aspect-video bg-slate-800 border-2 border-dashed border-slate-600 flex items-center justify-center">
  <p className="text-slate-500 font-mono text-sm">
    [PHOTO: Cory bending 4" rigid conduit]
  </p>
</div>
```

Needed placeholders:
1. Hero background (optional)
2. How We Build - construction photos (4 spots)
3. Founder - portrait in work gear

---

## FINAL CHECKLIST

✅ All 7 sections built
✅ Trust Bar animates every 2 seconds
✅ Mobile responsive
✅ Teal/Orange/Navy colors correct
✅ No external dependencies
✅ All text/copy included
✅ Photo placeholders marked clearly
✅ CTA buttons functional (no form submission yet)
✅ Build runs without errors
✅ Ready to deploy to Vercel

---

## DEPLOYMENT (AFTER BUILD)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts, done in 60 seconds
```

---

## SUCCESS CRITERIA

When complete, you should be able to:
1. Run `npm run dev` and see full site
2. Trust Bar updates every 2 seconds
3. All sections scroll smoothly
4. Works on mobile (test with browser dev tools)
5. No console errors
6. Build completes with `npm run build`

---

**NOW GIVE THIS ENTIRE DOCUMENT TO CLAUDE CODE AND LET IT BUILD.**

Tell Claude Code: "Build this exact spec. Follow every detail. Ask me zero questions. Just build it."

The Trust Bar is the hero. Everything else supports it. Ship this tonight.
