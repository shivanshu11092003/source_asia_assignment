# Source Asia Backend Assignment (Bun + File-Based Routing)

This repository contains the backend assignment implementing a Rate-Limited API and a Product Catalog API. It has been highly optimized using **Bun**, leveraging its blazing-fast HTTP server and native **File-Based Routing** architecture.

## Technical Stack & SDE-3 Optimizations
- **Bun**: Replaces Node.js for significantly faster startup times, execution, and native TypeScript support without `ts-node`.
- **File-Based Routing**: Utilizes `Bun.FileSystemRouter` to map the `src/api` directory structure directly to HTTP endpoints, keeping routes clean and predictable (similar to Next.js API routes).
- **Decoupled Architecture**: Standard Web APIs (`Request`, `Response`) are used in the routing layer, while business logic resides cleanly in isolated `services`.
- **Zero-Dependency Native Code**: Removed reliance on packages like `uuid`, using native `crypto.randomUUID()` instead.

## Getting Started

### Prerequisites
- [Bun](https://bun.sh/) (v1.0 or higher)

### Installation
1. Clone or extract this repository.
2. Install the dependencies:
   ```bash
   bun install
   ```

### Running the Server
You can run the server in development mode (with Hot Module Replacement):
```bash
bun run dev
```

To run in production mode:
```bash
bun run start
```
The server will start on port `3000` by default.

---

## Part 1: Rate-Limited API

The rate limiting algorithm uses a **Fixed-size Rolling Window**.
- Maximum of 5 accepted requests per `user_id` within a 1-minute (60 seconds) rolling window.
- The state is stored entirely in memory using a `Map`.

### Concurrency and Thread Safety
Because Bun runs JavaScript in a single thread with an event loop, synchronous map reads and writes are atomic.

### Endpoints

#### POST `/request`
- **Description**: Submits a request to the rate-limited API.
- **Example curl**:
  ```bash
  curl -X POST http://localhost:3000/request -H "Content-Type: application/json" -d '{"user_id": "user123", "payload": "test"}'
  ```

#### GET `/stats`
- **Description**: Retrieves statistics for all users.
- **Example curl**:
  ```bash
  curl http://localhost:3000/stats
  ```

---

## Part 2: Product Catalog with Media

The product catalog provides endpoints to create, list, and view products along with media URLs.

### Data Model and Performance Choices
- Data is stored in-memory in a `Map<string, Product>`.
- **List vs. Detail Performance**: `GET /products` returns a lightweight representation of the product containing only basic fields, `image_count`, `video_count`, and a single `thumbnail_url`. It *does not* serialize all 10,000+ media URLs, adhering strictly to the performance rule.

### Endpoints

#### POST `/products`
- **Description**: Creates a new product.
- **Example curl**:
  ```bash
  curl -X POST http://localhost:3000/products -H "Content-Type: application/json" -d '{"name": "Widget A", "sku": "SKU-001", "image_urls": ["http://test.com/a.jpg"]}'
  ```

#### GET `/products`
- **Description**: Lists products with pagination.
- **Example curl**:
  ```bash
  curl "http://localhost:3000/products?limit=20&offset=0"
  ```

#### GET `/products/:id`
- **Description**: Detail page.
- **Example curl**:
  ```bash
  curl http://localhost:3000/products/1234-uuid-5678
  ```

#### POST `/products/:id/media`
- **Description**: Appends media to an existing product.
- **Example curl**:
  ```bash
  curl -X POST http://localhost:3000/products/1234-uuid-5678/media -H "Content-Type: application/json" -d '{"image_urls": ["http://test.com/new.jpg"]}'
  ```
