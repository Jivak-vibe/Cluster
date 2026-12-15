---
title: Cluster Structure
tags:
  - cluster
  - structure
  - documentation
---

# Cluster Structure

A graph-style overview of the **Cluster** landing page project — a platform that connects Kolhapur's farmers and local shops.

## Product Flow

How the platform connects both sides.

```mermaid
flowchart LR
    F[Farmers\nList harvest and quantity] --> C[Cluster\nCheck, grade, pack]
    C --> S[Local shops\nOrder fresh stock]
    S -->|Payment| C
    C -->|Quick payout| F
    M[Market prices\nShahu Market Yard] -.-> F
    M -.-> S
```

## Site Structure

Section map of the landing page (`index.html`).

```mermaid
flowchart TD
    A[Cluster Landing Page] --> B[Topline\nFrom Kolhapur farms to your local shop]
    A --> C[Header / Nav]
    A --> D[Main]
    A --> E[Footer]

    C --> C1[Brand + logo video]
    C --> C2[Primary nav]
    C --> C3[CTA: Join Cluster]

    C2 --> N1[How it works]
    C2 --> N2[For farmers]
    C2 --> N3[For shops]
    C2 --> N4[Market prices]

    D --> H[Hero\nGood food. A fairer way.]
    D --> T[Ticker\nFair prices / Quick payouts / Fresh mornings / Local farms]
    D --> I[Intro #how-it-works\nOne simple connection]
    D --> ST[Steps\nHow Cluster works]
    D --> MK[Market #market\nKnow your price]
    D --> FA[Farmers #farmers\nGrow with peace of mind]
    D --> SH[Shops #shops\nGood mornings start here]
    D --> TR[Trust #trust\nClear at every step]
    D --> OR[Origin\nGrown around Kolhapur]
    D --> CL[Closing #get-started\nA better market starts with us]

    ST --> ST1[1. Farmers list what's ready]
    ST --> ST2[2. We check, grade, and pack]
    ST --> ST3[3. Shops get fresh stock]

    TR --> TR1[Payments you can follow]
    TR --> TR2[Quality you can check]
    TR --> TR3[Planned pickup and delivery]
    TR --> TR4[Careful sorting nearby]
    TR --> TR5[One clear view of the work]
    TR --> TR6[People to help, clear records]

    E --> E1[Footer brand + nav]
    E --> E2[Copyright / Rooted in Kolhapur]
```

## Project Files

```mermaid
flowchart TD
    R[Cluster2/] --> IH[index.html\nPage markup and content]
    R --> JS[script.js\nMenu toggle, year, motion preference]
    R --> CS[styles.css\nTheme, layout, components]
    R --> AS[assets/]
    R --> CP[copilot/]

    AS --> V[cluster-logo-splash-morph.mp4\nAnimated brand mark]

    CP --> SK[skills/\nobsidian-markdown, json-canvas, obsidian-bases]
    CP --> CC[copilot-conversations/]
```

## Section Reference

| Section | ID | Purpose |
| --- | --- | --- |
| Topline | — | Location/value message and quick link |
| Header | `#primary-nav` | Brand, navigation, join CTA |
| Hero | — | Main value proposition and audience CTAs |
| Ticker | — | Key promises strip |
| Intro | `#how-it-works` | Simple connection message |
| Steps | — | 3-step process (list, check/pack, deliver) |
| Market | `#market` | Price visibility (Shahu Market Yard) |
| Farmers | `#farmers` | Farmer-facing benefits and CTA |
| Shops | `#shops` | Shop-facing benefits and CTA |
| Trust | `#trust` | Trust pillars (payments, quality, logistics, records) |
| Origin | — | Kolhapur local roots |
| Closing | `#get-started` | Final call to action |
| Footer | — | Brand, nav, copyright |

## Key UI Behaviors

- **Mobile menu:** toggled by `.menu-toggle`, updates icon/label and `aria-expanded`.
- **Menu close:** closes on nav link click, outside click, or `Escape`.
- **Footer year:** set from `new Date().getFullYear()`.
- **Reduced motion:** pauses the brand logo video when `prefers-reduced-motion: reduce` is set.
