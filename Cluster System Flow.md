---
title: Cluster System Flow
tags:
  - cluster
  - system-flow
  - documentation
---

# Cluster System Flow

End-to-end system flow for the **Cluster** platform, showing how data and actions move across users, services, and storage.

## End-to-End System Flow

```mermaid
flowchart TD
    subgraph Users
        F[Farmer]
        S[Shop Owner]
        A[Admin / Ops]
    end

    subgraph Frontend
        FA[Farmer App]
        SA[Shop App]
        AD[Admin Dashboard]
    end

    subgraph Backend
        API[API Gateway / Backend API]
        AUTH[Auth]
        LIST[Listings]
        PRICE[Market Prices]
        ORD[Orders]
        LOG[Logistics]
        PAY[Payments]
        NOTIF[Notifications]
        AUD[Audit Log]
    end

    subgraph Data
        DB[(PostgreSQL)]
        CACHE[(Redis)]
        MQ[(Message Queue)]
    end

    F --> FA --> API
    S --> SA --> API
    A --> AD --> API

    API --> AUTH
    API --> LIST
    API --> PRICE
    API --> ORD
    API --> LOG
    API --> PAY

    AUTH --> DB
    LIST --> DB
    PRICE --> DB
    PRICE --> CACHE
    ORD --> DB
    LOG --> DB
    PAY --> DB

    ORD --> MQ
    PAY --> MQ
    MQ --> NOTIF
    MQ --> AUD
    AUD --> DB
    NOTIF --> F
    NOTIF --> S
```

## Listing to Delivery Flow

```mermaid
flowchart TD
    A[Farmer creates listing] --> B[Listing Service validates input]
    B --> C[Store listing in DB]
    C --> D[Listing visible to matching shops]
    D --> E[Shop checks market price]
    E --> F[Shop places order]
    F --> G[Order Service validates stock and price]
    G --> H{Stock available?}
    H -->|No| I[Reject order with reason]
    H -->|Yes| J[Create order in transaction]
    J --> K[Reserve listing quantity]
    K --> L[Create logistics task]
    L --> M[Schedule pickup from farmer]
    M --> N[Quality check, grade, pack]
    N --> O[Schedule morning delivery]
    O --> P[Deliver to shop]
    P --> Q[Mark order delivered]
    Q --> R[Trigger payment flow]
    R --> S[Send notifications and audit events]
```

## Order Status Flow

```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> Placed: Shop confirms order
    Placed --> Matched: Listing matched
    Matched --> PickupScheduled: Pickup planned
    PickupScheduled --> PickedUp: Farmer handover complete
    PickedUp --> QualityChecked: Graded and packed
    QualityChecked --> OutForDelivery: Dispatch started
    OutForDelivery --> Delivered: Shop received stock
    Delivered --> PaymentPending: Delivery confirmed
    PaymentPending --> Paid: Payment recorded
    Paid --> PayoutCompleted: Farmer payout completed
    PayoutCompleted --> [*]

    Placed --> Cancelled: Shop/admin cancels
    Matched --> Cancelled: Stock/quality issue
    PickupScheduled --> Cancelled: Pickup failed
    PaymentPending --> PaymentFailed: Payment issue
    PaymentFailed --> PaymentPending: Retry
```

## Payment and Payout Flow

```mermaid
flowchart TD
    A[Order delivered] --> B[Create payment record]
    B --> C[Attach idempotency key]
    C --> D{Duplicate request?}
    D -->|Yes| E[Return existing payment result]
    D -->|No| F[Start DB transaction]
    F --> G[Validate order and amount]
    G --> H{Valid?}
    H -->|No| I[Mark payment failed]
    H -->|Yes| J[Record shop payment]
    J --> K[Create farmer payout entry]
    K --> L[Update order/payment status]
    L --> M[Commit transaction]
    M --> N[Publish payment event]
    N --> O[Notify shop and farmer]
    N --> P[Write audit log]
    I --> Q[Publish failure event]
    Q --> O
```

## Notification and Audit Flow

```mermaid
flowchart LR
    E[Business event] --> Q[Message Queue]
    Q --> N[Notification Worker]
    Q --> A[Audit Worker]

    N --> C{Channel}
    C --> SMS[SMS]
    C --> WA[WhatsApp]
    C --> APP[In-app notification]

    A --> DB[(Audit Log Table)]
    DB --> AD[Admin Dashboard Review]
```

## System Flow Summary

| Flow | Trigger | Main services | Output |
| --- | --- | --- | --- |
| Listing | Farmer submits harvest | Auth, Listings, DB | Listing available for orders |
| Price check | Shop views market/prices | Market Prices, Cache, DB | Price reference shown |
| Order | Shop places order | Orders, Listings, DB | Matched order created |
| Logistics | Order matched | Logistics, Notifications | Pickup and delivery scheduled |
| Delivery | Dispatch completed | Logistics, Orders | Order marked delivered |
| Payment | Delivery confirmed | Payments, DB, Queue | Payment/payout recorded |
| Notification | Any key event | Queue, Notification worker | User informed |
| Audit | Sensitive/admin event | Queue, Audit worker, DB | Traceable activity record |
