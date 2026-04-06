# Police Station Hierarchy - Backend Service

A modular, layered Node.js API for managing hierarchical police structures.

## 🚀 Features
* **Layered Architecture:** Controller -> Service -> Repository pattern.
* **Hierarchy Management:** Full CRUD for police units (Zones, Districts, Stations, etc.).
* **Secure Access:** JWT-based access control restricted to assigned unit branches.
* **Performance:** Optimized recursive fetching using MongoDB `$graphLookup`.

## 🛠️ Tech Stack
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB Atlas
* **Auth:** JSON Web Tokens (JWT)

## 📋 API Overview
* `POST /api/auth/login`: Authenticate and receive unit-scoped token.
* `GET /api/data/hierarchy`: Fetch unit-specific tree based on user access.
* `POST /api/data/units`: Create new police units.
* `PUT /api/data/units/:id`: Update existing units.
* `DELETE /api/data/units/:id`: Delete units (checks for descendants).

## ⚙️ Setup
1. Clone the repo.
2. Run `npm install`.
3. Create `.env` with `MONGODB_URI` and `JWT_SECRET`.
4. Run `node seed.js` to import initial CSV data.
5. Run `npm start`.
