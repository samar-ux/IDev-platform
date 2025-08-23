# تشغيل المشروع محلياً

## المتطلبات
- Node.js (يفضّل 18+)
- npm
- DFX SDK (للتشغيل على ICP): https://internetcomputer.org/docs/building-apps/getting-started/install

## 1) تشغيل الواجهة فقط (React + Vite)
```
cd frontend
npm install
npm run dev
```
افتح: http://localhost:5173

## 2) تشغيل كامل مع ICP (Rust canister + Frontend assets)
في نافذة طرفية:
```
dfx start --background --clean
```
في نافذة أخرى داخل جذر المشروع:
```
dfx deploy
```
بعد النشر سيظهر رابط الواجهة (كانستر الأصول) في مخرجات الأمر.

---

# Run locally (English)

## Requirements
- Node.js (18+ recommended)
- npm
- DFX SDK: https://internetcomputer.org/docs/building-apps/getting-started/install

## 1) Frontend only (React + Vite)
```
cd frontend
npm install
npm run dev
```
Open: http://localhost:5173

## 2) Full ICP (Rust canister + assets)
Terminal 1:
```
dfx start --background --clean
```
Terminal 2 (project root):
```
dfx deploy
```
The deploy output will include the frontend assets canister URL.