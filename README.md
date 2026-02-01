# Cream & Puff (Angular + .NET 8) — Bakery / Pastry Shop Website

A **real‑world style** bakery website (public pages + order online) with a simple **admin back‑office**.

**Stack**
- Frontend: Angular 17 (standalone + routing)
- Backend: ASP.NET Core (.NET 8) Web API + Swagger
- DB: SQLite (auto‑created on first run)

---

## 1) Prerequisites
Install:
- **.NET SDK 8**
- **Node.js (LTS)**

---

## 2) Run the site (2 PowerShell windows)

### PowerShell A — Backend (API)
```powershell
cd .\backend\Bakery.Api
dotnet restore
dotnet run
```

API should listen on: **http://localhost:5205**

Swagger: **http://localhost:5205/swagger**

Health check: **http://localhost:5205/api/health**

---

### PowerShell B — Frontend (Angular)
```powershell
cd .\frontend\bakery-web
npm install
npm start
```

Frontend: **http://localhost:4200**

> If `npm install` fails:  
> Make sure TypeScript is compatible (this project uses **~5.4.5**):
> ```powershell
> npm pkg set devDependencies.typescript="~5.4.5"
> Remove-Item -Recurse -Force .\node_modules -ErrorAction SilentlyContinue
> Remove-Item -Force .\package-lock.json -ErrorAction SilentlyContinue
> npm install
> ```

---

## 3) Main pages
- `/` Home
- `/pastry` Pastry Shop (with subpages)
- `/breads-pizzas` Breads & Pizzas (with subpages)
- `/custom-cakes` Custom Cakes (with subpages)
- `/catering`
- `/cafe-bistro`
- `/order-online` (connects to API)
- `/checkout`
- `/contact`
- `/terms`

---

## 4) Admin back-office
- Login: `/admin`
- Dashboard: `/admin/dashboard`
  - Orders
  - Products (CRUD)
  - Categories (CRUD)

**Default admin**
- Email: `admin@example.com`
- Password: `Admin123!`

(You can change this in the backend seed.)

---

## 5) Notes
- The frontend calls the backend through `proxy.conf.json` (so you don’t need CORS while developing).
- SQLite DB file is created under `backend/Bakery.Api/App_Data/`.
