---
title: Cluster UI-UX Wireframe Connectivity
tags:
  - cluster
  - ui-ux
  - wireframes
  - documentation
---

# Cluster UI-UX Wireframe Connectivity

Wireframe-level screen connectivity for **Cluster**, showing how users move between key pages and app screens.

## Landing Page Wireframe Connectivity

```mermaid
flowchart TD
    A[Topline\nMessage + How it works link] --> B[Header / Nav]
    B --> C[Hero]
    B --> D[How it works]
    B --> E[Farmers section]
    B --> F[Shops section]
    B --> G[Market prices]
    B --> H[Join Cluster CTA]

    C --> C1[I'm a farmer CTA]
    C --> C2[I run a shop CTA]
    C1 --> E
    C2 --> F

    D --> D1[Step 1: Farmers list what's ready]
    D --> D2[Step 2: Check, grade, pack]
    D --> D3[Step 3: Shops get fresh stock]

    G --> G1[Market price card\nShahu Market Yard]
    E --> E1[Farmer benefits]
    E --> E2[Farmer join action]
    F --> F1[Shop benefits]
    F --> F2[Shop join action]

    H --> J[Get Started / Signup]
    E2 --> J
    F2 --> J

    J --> K{Select role}
    K --> L[Farmer onboarding]
    K --> M[Shop onboarding]

    N[Footer Nav] --> D
    N --> E
    N --> F
    N --> G
    N --> H
```

## Farmer App Wireframe Connectivity

```mermaid
flowchart LR
    L0[Landing Page] --> L1[Farmer Signup / Login]
    L1 --> L2[Farmer Dashboard]
    L2 --> L3[Create Listing]
    L2 --> L4[My Listings]
    L2 --> L5[Pickup Schedule]
    L2 --> L6[Payouts]
    L2 --> L7[Profile / Settings]

    L3 --> L3a[Crop details]
    L3a --> L3b[Quantity and availability]
    L3b --> L3c[Confirm listing]
    L3c --> L4

    L4 --> L4a[Listing detail]
    L4a --> L5
    L5 --> L5a[Pickup status]
    L5a --> L6
    L6 --> L6a[Payout detail]
```

## Shop App Wireframe Connectivity

```mermaid
flowchart LR
    S0[Landing Page] --> S1[Shop Signup / Login]
    S1 --> S2[Shop Dashboard]
    S2 --> S3[Market Prices]
    S2 --> S4[Browse Produce]
    S2 --> S5[Place Order]
    S2 --> S6[Deliveries]
    S2 --> S7[Payments / Records]
    S2 --> S8[Profile / Settings]

    S3 --> S4
    S4 --> S4a[Produce detail]
    S4a --> S5
    S5 --> S5a[Order confirmation]
    S5a --> S6
    S6 --> S6a[Delivery status]
    S6a --> S7
    S7 --> S7a[Payment detail / receipt]
```

## Admin / Ops Wireframe Connectivity

```mermaid
flowchart TD
    A0[Admin Login] --> A1[Ops Dashboard]
    A1 --> A2[User Verification]
    A1 --> A3[Listings Review]
    A1 --> A4[Orders]
    A1 --> A5[Logistics / Dispatch]
    A1 --> A6[Payments and Payouts]
    A1 --> A7[Market Price Updates]
    A1 --> A8[Support / Issues]
    A1 --> A9[Audit Logs]

    A2 --> A2a[Farmer profile]
    A2 --> A2b[Shop profile]
    A3 --> A4
    A4 --> A5
    A5 --> A6
    A8 --> A9
```

## Combined Screen Connectivity

```mermaid
flowchart TD
    LP[Landing Page] --> ROLE{Choose role}

    ROLE --> FSU[Farmer Signup/Login]
    ROLE --> SSU[Shop Signup/Login]
    ROLE --> AL[Admin Login]

    FSU --> FD[Farmer Dashboard]
    SSU --> SD[Shop Dashboard]
    AL --> AD[Admin Dashboard]

    FD --> FL[Create/Manage Listings]
    FD --> FP[Pickup and Payouts]

    SD --> SM[Market Prices]
    SD --> SO[Browse and Order]
    SD --> SP[Delivery and Payments]

    FL --> AO[Admin Order/Listing Review]
    SO --> AO
    AO --> LG[Logistics Screen]
    LG --> FP
    LG --> SP
    SP --> PAY[Payment Record]
    PAY --> FP
```

## Wireframe Screen Inventory

| Area | Screen | Primary user | Main action |
| --- | --- | --- | --- |
| Public | Landing page | Visitor | Understand value, choose role |
| Public | Signup/Login | Farmer/Shop/Admin | Authenticate and enter app |
| Farmer | Dashboard | Farmer | See listings, pickups, payouts |
| Farmer | Create listing | Farmer | Add crop, quantity, availability |
| Farmer | Pickup schedule | Farmer | Track pickup/handling status |
| Farmer | Payouts | Farmer | View payout status and history |
| Shop | Dashboard | Shop | See prices, orders, deliveries |
| Shop | Market prices | Shop | Check reference prices |
| Shop | Browse/Order | Shop | Select produce and place order |
| Shop | Delivery status | Shop | Track morning delivery |
| Shop | Payments/Records | Shop | View payment confirmation/history |
| Admin | Ops dashboard | Admin/Ops | Monitor platform activity |
| Admin | Verification | Admin/Ops | Approve/review users |
| Admin | Logistics/Dispatch | Admin/Ops | Manage pickup and delivery |
| Admin | Audit logs | Admin/Ops | Review sensitive actions |
