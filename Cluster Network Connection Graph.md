---
title: Cluster Network Connection Graph
tags:
  - cluster
  - network
  - connections
  - documentation
---

# Cluster Network Connection Graph

Network and connection view for the **Cluster** platform, showing how users, frontend, backend, data stores, and external services connect.

## Network Topology

```mermaid
flowchart TB
    subgraph Internet
        F[Farmer Device\nBrowser]
        S[Shop Device\nBrowser]
        A[Admin Device\nBrowser]
    end

    DNS[DNS]
    CDN[CDN / Static Hosting\nFrontend assets]
    LB[Load Balancer / HTTPS]

    subgraph App_Network[Application Network]
        WEB[Web App\nStatic Landing / Frontend]
        API[Backend API\nNode.js + Express]
        WORKER[Background Worker]
    end

    subgraph Data_Network[Private Data Network]
        DB[(PostgreSQL)]
        REDIS[(Redis Cache)]
        STORE[(Object Storage)]
        MQ[(Message Queue)]
    end

    subgraph External_Services[External Services]
        PAYGW[Payment Provider]
        SMS[SMS / WhatsApp Provider]
        MAPS[Maps / Location Service]
        MON[Monitoring / Logs]
    end

    F --> DNS
    S --> DNS
    A --> DNS
    DNS --> CDN
    DNS --> LB

    F -->|HTTPS| CDN
    S -->|HTTPS| CDN
    A -->|HTTPS| CDN

    CDN --> WEB
    F -->|HTTPS API calls| LB
    S -->|HTTPS API calls| LB
    A -->|HTTPS API calls| LB
    LB --> API

    API -->|SQL| DB
    API -->|Cache read/write| REDIS
    API -->|File upload/download| STORE
    API -->|Publish jobs/events| MQ
    WORKER -->|Consume jobs/events| MQ
    WORKER -->|Update records| DB

    API -->|Metrics/logs| MON
    WORKER -->|Metrics/logs| MON
    WORKER -->|Payment requests| PAYGW
    WORKER -->|Notification requests| SMS
    API -->|Route/distance lookup| MAPS
```

## Connection Graph (Simplified)

```mermaid
graph LR
    Farmer((Farmer)) ---|HTTPS| Frontend[Frontend]
    Shop((Shop)) ---|HTTPS| Frontend
    Admin((Admin)) ---|HTTPS| Frontend

    Farmer ---|HTTPS API| API[Backend API]
    Shop ---|HTTPS API| API
    Admin ---|HTTPS API| API

    Frontend --- CDN[CDN]
    API --- LB[Load Balancer]
    LB --- Internet((Internet))

    API --- DB[(PostgreSQL)]
    API --- Redis[(Redis)]
    API --- Storage[(Object Storage)]
    API --- Queue[(Message Queue)]
    Queue --- Worker[Worker]

    Worker --- Payment[Payment Provider]
    Worker --- Notify[SMS/WhatsApp]
    API --- Maps[Maps Service]
    API --- Monitor[Monitoring]
    Worker --- Monitor
```

## Connection Details

| Source | Destination | Protocol / Channel | Purpose |
| --- | --- | --- | --- |
| Farmer/Shop/Admin browser | CDN | HTTPS | Load frontend assets (HTML, CSS, JS, images) |
| Farmer/Shop/Admin browser | Load Balancer | HTTPS | API requests and responses |
| Load Balancer | Backend API | HTTP/HTTPS (internal) | Route traffic to app server |
| Backend API | PostgreSQL | TCP/SQL | Store and read business data |
| Backend API | Redis | TCP | Cache prices/sessions/frequent reads |
| Backend API | Object Storage | HTTPS/API | Store listing images/documents |
| Backend API | Message Queue | AMQP/TCP (or provider SDK) | Publish async jobs/events |
| Worker | Message Queue | AMQP/TCP (or provider SDK) | Consume jobs/events |
| Worker | PostgreSQL | TCP/SQL | Update payment/notification/audit records |
| Worker | Payment Provider | HTTPS | Payment/payout processing |
| Worker | SMS/WhatsApp Provider | HTTPS | Send notifications |
| Backend API | Maps/Location Service | HTTPS | Route/distance/locality support |
| Backend API / Worker | Monitoring/Logs | HTTPS/Agent | Observability and alerts |

## Network Zones

```mermaid
flowchart LR
    subgraph Public[Public Zone]
        U[Users]
        CDN[CDN]
    end

    subgraph DMZ[Edge Zone]
        LB[Load Balancer]
    end

    subgraph Private[Private App Zone]
        API[Backend API]
        WORKER[Worker]
    end

    subgraph Data[Private Data Zone]
        DB[(PostgreSQL)]
        REDIS[(Redis)]
        MQ[(Queue)]
        STORE[(Storage)]
    end

    subgraph External[External Zone]
        PAY[Payment Provider]
        SMS[SMS/WhatsApp]
        MAPS[Maps]
    end

    U --> CDN
    U --> LB
    LB --> API
    API --> DB
    API --> REDIS
    API --> MQ
    API --> STORE
    MQ --> WORKER
    WORKER --> DB
    WORKER --> PAY
    WORKER --> SMS
    API --> MAPS
```

## Notes

- **Public traffic:** only CDN and load balancer are publicly reachable.
- **Private services:** API, worker, database, cache, queue, and storage stay in private network zones.
- **Encryption:** use HTTPS for external traffic and TLS/encrypted connections inside the platform where supported.
- **Outbound-only externals:** payment, SMS/WhatsApp, and maps are third-party services called by the platform.
- **Scaling path:** add more API/worker instances behind the load balancer; keep DB/queue managed.
