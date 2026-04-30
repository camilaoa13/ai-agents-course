# Aura — Part 2 · Hyper-Personalized Product Layouts

AI Agents Course · Week 3 Deliverable

## Stack
- **Next.js 14** (App Router)
- **Tailwind CSS** (design tokens in `tailwind.config.ts`)
- **Framer Motion** (page transitions, cart animations, onboarding)
- **TypeScript**

## Screens
| Route | Screen |
|---|---|
| `/` | Home + Onboarding overlay |
| `/precision` | Precision & Control layout |
| `/mood` | Aesthetics & Ritual layout |
| `/value` | Long-term Value layout |

## Run locally
```bash
cd part-2-aura
npm install
npm run dev
# → http://localhost:3000
```

## Deploy to Vercel
```bash
# First time
npx vercel

# After that, every git push auto-deploys
git add . && git commit -m "update" && git push
```

Or connect via Vercel dashboard:
1. Go to vercel.com → New Project
2. Import `ai-agents-course` repo
3. Set **Root Directory** to `part-2-aura`
4. Deploy

## Figma MCP
Figma file: https://www.figma.com/design/9oegESHoYvZPA6CyyI26JJ

## Components
| Component | File | Figma link |
|---|---|---|
| `Nav` | `components/Nav.tsx` | Nav component |
| `CartPanel` | `components/CartPanel.tsx` | Cart Panel |
| `SpecGrid` | `components/SpecGrid.tsx` | Spec Grid |
| `ReviewCard` | `components/ReviewCard.tsx` | Review Card |
| `ReviewSummary` | `components/ReviewSummary.tsx` | Review Summary |

## Design tokens
All tokens live in `tailwind.config.ts` and map directly to Figma variables:

| Token | Value | Figma |
|---|---|---|
| `ink` | `#0C0B0A` | Ink/Primary |
| `gold` | `#9A6A38` | Gold/Primary |
| `sage` | `#4A7055` | Sage/Primary |
| `cream` | `#F8F6F3` | Off White |
| `cream-dark` | `#E5E1DA` | Border |
