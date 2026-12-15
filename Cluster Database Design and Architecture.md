---
title: Cluster Database Design and Architecture
tags:
  - cluster
  - database
  - architecture
  - scalability
  - documentation
---






# Cluster Database Design and Architecture

Database design and scalability plan for the **Cluster** platform (farmers, shops, listings, orders, logistics, payments).

## 1. SQL vs. NoSQL Databases

| Need | Choice | Why |
| --- | --- | --- |
| Users, listings, orders, payments, payouts | SQL (PostgreSQL) | Relational data, constraints, joins, transactions, strong integrity |
| Sessions/cache/hot price lookups | NoSQL (Redis, key-value) | Fast reads, TTL, simple ephemeral data |
| Logs/analytics events (optional) | NoSQL/document or warehouse | Flexible event shape, high write volume |
| Images/documents | Object storage + DB metadata | Efficient binary storage, DB keeps references |

**Cluster decision:** PostgreSQL as the primary OLTP database; Redis for caching/rate limits; object storage for files.

## 2. CAP Theorem (Consistency, Availability, Partition Tolerance)

In a network partition, a distributed system must choose between consistency and availability.

| Cluster data | CAP leaning | Reason |
| --- | --- | --- |
| Orders, payments, payouts, inventory reservation | CP (Consistency + Partition tolerance) | Wrong money/stock is worse than temporary unavailability |
| Market price display, catalog browsing | AP (Availability + Partition tolerance) | Slightly stale data is acceptable if service stays up |
| Notifications | AP | Retries are acceptable; eventual delivery is fine |

## 3. Indexing & Query Optimization

**Key indexes:**

| Table | Index | Purpose |
| --- | --- | --- |
| `users` | `phone` (unique), `role` | Login/lookup, role filters |
| `listings` | `farmer_id`, `(status, crop)`, `created_at` | Farmer dashboard, shop browsing |
| `orders` | `shop_id`, `status`, `placed_at` | Shop order history, ops queues |
| `order_items` | `order_id`, `listing_id` | Order detail joins |
| `payments` | `order_id` (unique), `idempotency_key` (unique) | Payment lookup, duplicate prevention |
| `deliveries` | `order_id`, `status`, `pickup_at` | Dispatch and tracking |

**Query optimization practices:**
- Use `EXPLAIN ANALYZE` for slow queries.
- Avoid `SELECT *`; fetch needed columns.
- Paginate lists (`LIMIT/OFFSET` for small sets, cursor pagination for large lists).
- Use composite indexes for common filters (`status + created_at`).
- Precompute/refresh market price summaries for read-heavy screens.

## 4. Data Partitioning (Horizontal & Vertical)

```mermaid
flowchart TD
    A[Data Partitioning] --> H[Horizontal Partitioning]
    A --> V[Vertical Partitioning]

    H --> H1[Orders partitioned by date/month]
    H --> H2[Audit logs partitioned by date]
    H --> H3[Listings partitioned by region later]

    V --> V1[User core table: id, role, phone, status]
    V --> V2[User profile table: address, business details]
    V --> V3[Order table: core status/amount]
    V --> V4[Order metadata: notes, debug/ops fields]
```

- **Horizontal:** split large tables by rows (e.g., orders by month, logs by date) to keep indexes smaller.
- **Vertical:** split wide tables by columns (hot/core fields separate from large/rare fields) to speed common reads.

## 5. Eventual Consistency vs. Strong Consistency

| Flow | Consistency | Example |
| --- | --- | --- |
| Payment recording | Strong | Debit/credit/order status must be correct before confirmation |
| Inventory reservation | Strong | Prevent overselling the same harvest quantity |
| Order status in dashboard | Strong for write, read-after-write where needed | Shop sees placed order immediately |
| Market price board | Eventual | Price can refresh every few minutes |
| Notifications | Eventual | SMS/WhatsApp may arrive after a short delay |
| Analytics/reporting | Eventual | Warehouse can lag behind OLTP |

## 6. Write-Ahead Logging (WAL)

PostgreSQL uses WAL: changes are written to the log before data files are considered committed.

**Cluster benefit:**
- Crash recovery: committed payments/orders can be recovered after failure.
- Replication: WAL streams changes to replicas.
- Point-in-time recovery: restore DB to a specific moment if bad data is introduced.

```mermaid
flowchart LR
    T[Transaction\nOrder/Payment] --> WAL[WAL Log]
    WAL --> C[Commit acknowledged]
    WAL --> DATA[Data files applied]
    WAL --> REP[Replica replay]
```

## 7. Database Replication (Master-Slave, Multi-Master, Read Replicas)

```mermaid
flowchart TB
    APP[Backend API] -->|Writes| P[(Primary / Master)]
    P -->|WAL replication| R1[(Read Replica 1)]
    P -->|WAL replication| R2[(Read Replica 2)]
    APP -->|Reads: dashboards/prices| R1
    APP -->|Reads: reports| R2
    ADM[Admin/Reports] --> R2
```

| Mode | Use in Cluster |
| --- | --- |
| Master-Slave (Primary-Replica) | Primary for writes; replicas for reads. Best starting point |
| Read Replicas | Shop price browsing, admin reports, analytics queries |
| Multi-Master | Not default; adds conflict complexity. Consider only for multi-region active-active later |

**Failover:** promote a replica to primary if primary fails (managed DB or Patroni-style setup).

## 8. Database Sharding Strategies

Sharding is for future scale when one primary DB cannot handle load/data size.

```mermaid
flowchart TD
    APP[App] --> ROUTER[Shard Router]
    ROUTER --> S1[(Shard 1\nKolhapur North)]
    ROUTER --> S2[(Shard 2\nKolhapur South)]
    ROUTER --> S3[(Shard 3\nOther districts)]
```

| Strategy | Example | Pros/Cons |
| --- | --- | --- |
| Range-based | Orders by date range | Easy time queries; hot recent shard |
| Hash-based | `user_id` hash | Even distribution; harder range queries |
| Directory-based | Lookup table maps region to shard | Flexible; directory becomes dependency |

**Cluster recommendation:** start single primary + replicas; shard by region/tenant only when needed.

## 9. Data Warehousing & OLAP vs. OLTP

| Aspect | OLTP (Cluster app DB) | OLAP (Analytics warehouse) |
| --- | --- | --- |
| Purpose | Run daily operations | Reporting and insights |
| Queries | Small read/write transactions | Large aggregates/scans |
| Data | Current, normalized | Historical, denormalized |
| Example | Place order, record payment | Daily sales by crop/region, farmer payout trends |
| Store | PostgreSQL | Warehouse (e.g., BigQuery/ClickHouse/Postgres replica + BI) |

```mermaid
flowchart LR
    OLTP[(PostgreSQL OLTP)] --> ETL[ETL/ELT Jobs]
    ETL --> DW[(Data Warehouse / OLAP)]
    DW --> BI[Dashboards/Reports]
```

## 10. ACID vs. BASE Properties

| Property set | Where used in Cluster |
| --- | --- |
| ACID | Orders, payments, payouts, inventory reservation |
| BASE | Cache, notifications, analytics, price-board freshness |

- **ACID:** Atomicity, Consistency, Isolation, Durability — use for money and stock.
- **BASE:** Basically Available, Soft state, Eventual consistency — use for speed/scale where stale data is acceptable.

## 11. Scalability & Performance

### Load Balancing (Round Robin, Least Connections, etc.)

```mermaid
flowchart LR
    U[Users] --> LB[Load Balancer]
    LB --> A1[App Server 1]
    LB --> A2[App Server 2]
    LB --> A3[App Server 3]
```

| Algorithm | Use |
| --- | --- |
| Round Robin | Simple equal distribution for stateless APIs |
| Least Connections | Better when requests have uneven duration |
| IP Hash / Sticky | Only if session stickiness is required (prefer stateless JWT) |
| Weighted | When servers have different capacities |

### Caching Strategies (LRU, LFU, Write-Through, Write-Back)

| Strategy | Cluster use |
| --- | --- |
| LRU (Least Recently Used) | Cache recent product/price lookups; evict old entries |
| LFU (Least Frequently Used) | Keep frequently viewed crop/market data hot |
| Write-Through | Write to DB and cache together for critical price/config reads |
| Write-Back | Buffer non-critical analytics counters; higher risk, use carefully |

**Cache candidates:** market prices, crop catalog, user profile snapshots, rate-limit counters.

### Horizontal vs. Vertical Scaling

| Type | Cluster example | Tradeoff |
| --- | --- | --- |
| Vertical scaling | Bigger DB/app server (CPU/RAM) | Simple, limited ceiling |
| Horizontal scaling | More API/worker instances | Better scale/resilience, needs stateless design |

### Sharding Techniques (Range-based, Hash-based, Directory-based)

- **Range-based:** order date ranges (`2026-01`, `2026-02`) — easy archiving, recent range may be hot.
- **Hash-based:** hash(`shop_id`/`farmer_id`) — balanced load, cross-shard queries harder.
- **Directory-based:** lookup service maps region/customer group to shard — flexible routing.

### Auto-scaling

```mermaid
flowchart TD
    M[Metrics\nCPU, RPS, queue depth] --> AS[Auto-scaler]
    AS -->|Scale out| API2[Add API/Worker instances]
    AS -->|Scale in| API1[Remove idle instances]
    Q[Queue depth high] --> AS
```

- Scale API pods/instances on CPU/RPS.
- Scale workers on queue depth (notifications, payouts, reports).

### Content Delivery Networks (CDN)

- Serve landing page assets, images, CSS, JS from CDN edge locations.
- Reduces latency for farmers/shops and offloads origin server.
- Cache static assets aggressively; version files for safe updates.

### Distributed Databases

- Use when data/traffic exceeds one node or multi-region availability is required.
- For Cluster's early stage: PostgreSQL primary + replicas is enough.
- Future option: distributed SQL (Citus/CockroachDB/Yugabyte) if multi-region scale is needed.

### Data Replication Strategies

| Strategy | Use |
| --- | --- |
| Synchronous replication | Critical failover replica when zero data loss is required |
| Asynchronous replication | Read replicas/reporting; lower write latency, small lag possible |
| Semi-synchronous | Balance between safety and latency |

### Connection Pooling

```mermaid
flowchart LR
    API1[API Instance 1] --> POOL[Connection Pooler\nPgBouncer]
    API2[API Instance 2] --> POOL
    API3[API Instance 3] --> POOL
    POOL --> DB[(PostgreSQL)]
```

- Use a pooler (PgBouncer) to limit DB connections.
- Prevents connection exhaustion when many API instances scale horizontally.
- Configure pool size based on DB capacity and transaction duration.

### Throttling and Rate Limiting

| Endpoint/action | Limit example | Purpose |
| --- | --- | --- |
| Login/OTP | 5 attempts per minute per phone/IP | Prevent brute force/abuse |
| Price/listing reads | 100 req/min per user | Protect API from bursts |
| Order creation | 10 req/min per shop | Prevent accidental duplicates/spam |
| Admin APIs | Strict role + lower burst limit | Protect sensitive operations |

**Implementation:** Redis token bucket/sliding window; return `429 Too Many Requests`.

## Recommended Starting Architecture

```mermaid
flowchart TB
    C[Clients] --> CDN[CDN]
    C --> LB[Load Balancer]
    LB --> API[API Servers\nStateless]
    API --> REDIS[(Redis\nCache + Rate Limit)]
    API --> PG[(PostgreSQL Primary\nOLTP, ACID)]
    PG --> R[(Read Replica)]
    API --> MQ[(Queue)]
    MQ --> W[Workers]
    PG --> ETL[ETL/ELT]
    ETL --> DW[(OLAP Warehouse)]
```

This starts simple (single primary PostgreSQL, read replica, Redis, queue, CDN) and scales to partitioning/sharding only when real load requires it.
