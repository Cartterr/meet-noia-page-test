# Meet Noia Page Test

Simple full-stack quickstart with separate apps:
- `frontend`: Vite + TypeScript
- `backend`: Express + TypeScript

## Quickstart

### 1) Backend
```powershell
cd backend
npm install
npm run dev
```

### 2) Frontend (new terminal)
```powershell
cd frontend
npm install
npm run dev
```

Frontend default API base URL is `http://localhost:3000`.

Optional override:
```powershell
$env:VITE_API_BASE_URL="http://localhost:3000"
npm run dev
```

## Build checks

```powershell
cd backend; npm run build
cd ../frontend; npm run build
```