---
title: Cluster User Flow
tags:
  - cluster
  - user-flow
  - documentation
---

# Cluster User Flow

User flow for the **Cluster** platform, covering the two main audiences: farmers and local shop owners.

## High-Level Flow

```mermaid
flowchart TD
    A[Visitor lands on Cluster site] --> B{Choose role}
    B -->|I'm a farmer| F[Farmer path]
    B -->|I run a shop| S[Shop path]

    F --> F1[Join Cluster]
    F1 --> F2[List harvest and quantity]
    F2 --> C[Cluster platform]

    S --> S1[Join Cluster]
    S1 --> S2[Check market prices]
    S2 --> S3[Place stock order]
    S3 --> C

    C --> C1[Confirm supply and demand]
    C1 --> C2[Check, grade, and pack produce]
    C2 --> C3[Plan pickup and delivery]
    C3 --> D[Fresh delivery to shop]
    D --> P[Payment recorded]
    P --> FP[Farmer receives quick payout]
    P --> SR[Shop receives stock and clear record]
```

## Farmer Flow

```mermaid
flowchart TD
    A[Farmer visits site] --> B[Clicks I'm a farmer]
    B --> C[Reads farmer benefits\nFair price, quick payout, less running around]
    C --> D[Joins Cluster]
    D --> E[Lists what's ready\nCrop, quantity, availability]
    E --> F[Cluster confirms pickup]
    F --> G[Produce checked, graded, packed]
    G --> H[Delivered to local shop]
    H --> I[Payment processed]
    I --> J[Farmer gets quick payout]
    J --> K[Farmer tracks sale and payment]
```

## Shop Flow

```mermaid
flowchart TD
    A[Shop owner visits site] --> B[Clicks I run a shop]
    B --> C[Reads shop benefits\nFresh stock, reliable mornings, clear prices]
    C --> D[Joins Cluster]
    D --> E[Checks market prices\nShahu Market Yard reference]
    E --> F[Orders needed stock]
    F --> G[Cluster matches order with nearby supply]
    G --> H[Produce sorted and packed]
    H --> I[Morning delivery to shop]
    I --> J[Shop receives fresh stock]
    J --> K[Shop pays with clear record]
```

## Shared Platform Flow

```mermaid
flowchart LR
    subgraph Farmers
        F1[List harvest]
        F2[Get payout]
    end

    subgraph Cluster Platform
        P1[Match supply and demand]
        P2[Quality check and grading]
        P3[Packing and sorting]
        P4[Pickup and delivery planning]
        P5[Price visibility]
        P6[Payment and records]
    end

    subgraph Shops
        S1[Check prices]
        S2[Order stock]
        S3[Receive delivery]
    end

    F1 --> P1
    S2 --> P1
    P1 --> P2 --> P3 --> P4 --> S3
    P5 --> F1
    P5 --> S1
    S3 --> P6 --> F2
```

## Flow Summary

| Stage | Farmer | Cluster | Shop |
| --- | --- | --- | --- |
| Discover | Lands on site, chooses farmer path | Shows value proposition | Lands on site, chooses shop path |
| Join | Signs up / gets started | Onboards user | Signs up / gets started |
| Plan | Lists harvest and quantity | Shows market prices | Checks prices and orders stock |
| Match | Waits for pickup confirmation | Matches supply and demand | Waits for delivery confirmation |
| Handle | Hands over produce | Checks, grades, packs, sorts | Prepares to receive stock |
| Deliver | — | Plans pickup and morning delivery | Receives fresh stock |
| Settle | Receives quick payout | Records payment clearly | Pays with clear record |
