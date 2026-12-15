---
title: Cluster System Design Architecture
tags:
  - cluster
  - system-design
  - architecture
  - documentation
---

# Cluster System Design Architecture

Proposed system design for the **Cluster** platform — connecting Kolhapur farmers and local shops through listings, pricing, orders, logistics, and payments.

> [!note] Scope
> The current repository is a static landing page (`index.html`, `styles.css`, `script.js`). This document describes a practical architecture for the full Cluster platform.

## High-Level Architecture

```mermaid
flowchart TB
    subgraph Clients
        FW[Farmer Web App]
        SW[Shop Web App]
        AW[Admin / Ops Dashboard]
    end

    CDN[CDN / Static Hosting]
    API[API Gateway / Backend API]

    FW --> CDN
    SW --> CDN
    AW --> CDN
    FW --> API
    SW --> API
    AW --> API

    subgraph Backend Services
        AUTH[Auth Service]
        USER[User/Profile Service]
        LIST[Listing Service]
        ORDER[Order Service]
        PRICE[Market Price Service]
        LOG[Logistics Service]
        PAY[Payment Service]
        NOTIF[Notification Service]
        AUDIT[Audit/Activity Service]
    end

    API --> AUTH
    API --> USER
    API --> LIST
    API --> ORDER
    API --> PRICE
    API --> LOG
    API --> PAY
    API --> NOTIF
    API --> AUDIT

    subgraph Data Layer
        DB[(PostgreSQL)]
        CACHE[(Redis Cache)]
        OBJ[(Object Storage)]
        MQ[(Message Queue)]
    end

    AUTH --> DB
    USER --> DB
    LIST --> DB
    ORDER --> DB
    PRICE --> DB
    LOG --> DB
    PAY --> DB
    AUDIT --> DB

    PRICE --> CACHE
    AUTH --> CACHE
    LIST --> OBJ
    ORDER --> MQ
    PAY --> MQ
    MQ --> NOTIF
    MQ --> AUDIT
```

## Core Components

| Component | Responsibility |
| --- | --- |
| Farmer Web App | Farmer onboarding, harvest listings, pickup status, payout visibility |
| Shop Web App | Shop onboarding, market prices, ordering, delivery tracking, payment records |
| Admin/Ops Dashboard | Verification, quality checks, dispatch planning, support, monitoring |
| API Gateway / Backend API | Request routing, auth enforcement, validation, rate limiting |
| Auth Service | Signup/login, roles (farmer/shop/admin), sessions/tokens |
| User/Profile Service | Farmer/shop profiles, locations, contact and business details |
| Listing Service | Crop listings, quantity, availability, quality grade |
| Order Service | Shop orders, matching, order status lifecycle |
| Market Price Service | Shahu Market Yard price references and price visibility |
| Logistics Service | Pickup scheduling, sorting/packing, delivery routes, delivery status |
| Payment Service | Payment records, shop payments, farmer payouts, idempotent transactions |
| Notification Service | SMS/WhatsApp/app notifications for orders, pickup, delivery, payout |
| Audit/Activity Service | Traceable activity log for sensitive/admin actions |

## Order and Fulfillment Flow

```mermaid
sequenceDiagram
    participant F as Farmer
    participant FA as Farmer App
    participant API as Backend API
    participant L as Listing Service
    participant O as Order Service
    participant LG as Logistics Service
    participant P as Payment Service
    participant S as Shop App
    participant SH as Shop

    F->>FA: List harvest and quantity
    FA->>API: Create listing
    API->>L: Save listing
    SH->>S: Browse prices and place order
    S->>API: Create order
    API->>O: Match order to listing
    O->>LG: Create pickup and delivery task
    LG->>F: Pickup scheduled
    LG->>SH: Morning delivery scheduled
    LG->>O: Delivery completed
    O->>P: Record payment and payout
    P->>SH: Payment confirmation
    P->>F: Payout confirmation
```

## Data Model (Conceptual)

```mermaid
erDiagram
    USER ||--o{ FARMER_PROFILE : has
    USER ||--o{ SHOP_PROFILE : has
    FARMER_PROFILE ||--o{ LISTING : creates
    SHOP_PROFILE ||--o{ ORDER : places
    LISTING ||--o{ ORDER_ITEM : supplies
    ORDER ||--|{ ORDER_ITEM : contains
    ORDER ||--o| DELIVERY : fulfilled_by
    ORDER ||--o| PAYMENT : settled_by
    PAYMENT ||--o{ PAYOUT : includes
    FARMER_PROFILE ||--o{ PAYOUT : receives
    MARKET_PRICE ||--o{ LISTING : informs

    USER {
        uuid id
        string role
        string phone
        string name
        string status
    }
    LISTING {
        uuid id
        uuid farmer_id
        string crop
        decimal quantity
        decimal price
        string quality_grade
        string status
    }
    ORDER {
        uuid id
        uuid shop_id
        string status
        datetime placed_at
        decimal total_amount
    }
    DELIVERY {
        uuid id
        uuid order_id
        datetime pickup_at
        datetime delivered_at
        string status
    }
    PAYMENT {
        uuid id
        uuid order_id
        decimal amount
        string status
        string idempotency_key
    }
```

## Deployment View

```mermaid
flowchart LR
    U[Users\nFarmers / Shops / Admin] --> WEB[Web Browser]
    WEB --> CDN[CDN / Static Frontend Hosting]
    WEB --> LB[Load Balancer / HTTPS]
    LB --> APP[App Server\nNode.js + Express API]
    APP --> DB[(PostgreSQL)]
    APP --> REDIS[(Redis)]
    APP --> STORE[(Object Storage)]
    APP --> QUEUE[(Message Queue)]
    QUEUE --> WORKER[Background Workers]
    WORKER --> SMS[SMS/WhatsApp Provider]
    WORKER --> PAYGW[Payment Provider]
    APP --> OBS[Logs / Monitoring]
    WORKER --> OBS
```

## Design Notes

- **Roles:** farmer, shop, admin/ops — enforce role-based access on every API.
- **Money:** use decimal/Numeric for prices, payments, and payouts; never floating-point money.
- **Transactions:** order/payment/payout state changes should run in DB transactions.
- **Idempotency:** payment and payout endpoints should require idempotency keys.
- **Auditability:** keep immutable records for order status changes, payments, and admin actions.
- **Local context:** market price data is anchored around Kolhapur (e.g., Shahu Market Yard).
- **Reliability:** queue notifications and background jobs so user actions are not blocked by external providers.
- **Scalability:** start as a modular monolith; split services only when load or team boundaries require it.
