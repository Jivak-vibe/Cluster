---
title: Cluster Product
tags:
  - cluster
  - product
  - documentation
---

# Cluster Product

**Cluster** is a local supply platform that connects Kolhapur farmers and nearby shops, making fresh produce trade fairer, simpler, and more reliable.

## Product Vision

Create a trusted local market connection where farmers earn fairly and shops get fresh stock on time.

## Problem

```mermaid
flowchart LR
    F[Farmers] -->|Uncertain prices\nDelayed payments\nExtra travel| P[Broken local supply flow]
    S[Shops] -->|Inconsistent supply\nUnclear quality\nEarly market hassle| P
    P --> L[Wasted time and lost value]
```

## Solution

```mermaid
flowchart LR
    F[Farmers] --> C[Cluster Platform]
    S[Shops] --> C
    C --> FP[Fair prices and quick payouts]
    C --> SS[Fresh stock and reliable delivery]
    C --> T[Clear records and trust]
```

## Target Users

| User | Goal | Pain point |
| --- | --- | --- |
| Farmer | Sell harvest at fair price and get paid quickly | Price uncertainty, middle steps, delayed payment |
| Shop owner | Buy fresh produce reliably for morning sales | Inconsistent supply, quality issues, market runs |
| Admin/Ops | Keep marketplace reliable and fair | Manual coordination, disputes, tracking issues |

## Core Value Proposition

| For farmers | For shops |
| --- | --- |
| Fair, visible pricing | Fresh produce from nearby farms |
| Quick payouts | Reliable morning delivery |
| Less running around | Clear quality and records |
| Local market access | Simpler ordering |

## Core Product Features

```mermaid
flowchart TD
    C[Cluster] --> F[Farmer Features]
    C --> S[Shop Features]
    C --> O[Ops/Admin Features]

    F --> F1[Farmer onboarding]
    F --> F2[Create harvest listing]
    F --> F3[Pickup status]
    F --> F4[Payout tracking]

    S --> S1[Shop onboarding]
    S --> S2[Market price view]
    S --> S3[Browse and order produce]
    S --> S4[Delivery tracking]
    S --> S5[Payment records]

    O --> O1[User verification]
    O --> O2[Quality check/grading]
    O --> O3[Dispatch and logistics]
    O --> O4[Payment/payout support]
    O --> O5[Audit and issue handling]
```

## Product Flow (Simple)

1. Farmer lists what is ready.
2. Cluster checks, grades, and packs.
3. Shop orders and receives fresh stock.
4. Payment is recorded and farmer gets paid.

## MVP Scope

| In scope (MVP) | Later |
| --- | --- |
| Landing/onboarding for farmers and shops | Mobile apps |
| Listings and basic ordering | Advanced demand forecasting |
| Market price display | Dynamic pricing engine |
| Manual/assisted logistics tracking | Route optimization |
| Basic payment records/payout tracking | Full automated settlements |
| Admin verification and support | Multi-region marketplace |

## Success Metrics

| Metric | What it shows |
| --- | --- |
| Active farmers | Supply-side adoption |
| Active shops | Demand-side adoption |
| Orders fulfilled | Marketplace usage |
| On-time deliveries | Logistics reliability |
| Payout time | Farmer trust |
| Repeat orders | Shop retention |
| Dispute rate | Quality/process health |

## Product Principles

- **Local first:** built around Kolhapur farms and shops.
- **Fairness:** transparent pricing and clear records.
- **Trust:** quality checks, traceable payments, visible status.
- **Simplicity:** easy flows for non-technical users.
- **Reliability:** fresh delivery and predictable operations.
