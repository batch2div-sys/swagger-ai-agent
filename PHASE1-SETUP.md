# Phase 1 Setup Instructions & Troubleshooting

## Quick Start

### Windows Command Line
```cmd
cd c:\Users\reach\Desktop\GenAI\week15\Agent\Enterprise_Swagger_AI_design\swagger_agent_ai\swagger-ai-agent
setup-phase1.bat
```

### macOS/Linux
```bash
cd /path/to/swagger-ai-agent
bash setup-phase1.sh
```

---

## Manual Setup Steps

If the automated scripts don't work, follow these steps:

### Step 1: Clear Previous Installation
```cmd
cd c:\Users\reach\Desktop\GenAI\week15\Agent\Enterprise_Swagger_AI_design\swagger_agent_ai\swagger-ai-agent

# Remove old node_modules and package-lock.json
rmdir /s /q node_modules
del package-lock.json
```

### Step 2: Install Dependencies
```cmd
npm install
```

**Expected output:**
```
added XXX packages, and audited XXX packages in XXs
```

### Step 3: Build TypeScript
```cmd
npm run build
```

**Expected output:**
```
# (no errors, creates dist/ folder)
```

### Step 4: Run Tests
```cmd
npm test
```

**Expected output:**
```
PASS  src/tests/unit/logger.test.ts
  Logger
    ✓ should be defined
    ✓ should have info method
    ✓ should have error method
    ✓ should have debug method
    ✓ should log info message without error
    ✓ should log error message without error

Test Suites: 1 passed, 1 total
Tests:       6 passed, 6 total
```

### Step 5: Start Development Server
```cmd
npm run dev
```

**Expected output:**
```
Server running on http://localhost:3000
Environment: development
```

### Step 6: Test Health Endpoint (in another terminal)
```cmd
curl http://localhost:3000/health
```

**Expected output:**
```json
{"status":"ok","timestamp":"2025-12-07T...","uptime":...}
```

---

## Common Errors & Fixes

### Error: `Cannot find module 'express'`
**Cause:** Dependencies not installed
**Fix:**
```cmd
npm install
```

### Error: `Cannot find module 'dotenv'`
**Cause:** dotenv missing from package.json
**Fix:**
```cmd
npm install dotenv
```

### Error: `TypeScript compilation failed`
**Cause:** tsconfig.json misconfiguration
**Fix:**
```cmd
npm run build -- --listFiles
```
Check output for the actual error. Usually it's a missing type definition.

### Error: `Port 3000 already in use`
**Cause:** Another process using port 3000
**Fix:**
```cmd
# Change port in .env
NODE_ENV=development
PORT=3001
LOG_LEVEL=debug
```

Then restart:
```cmd
npm run dev
```

### Error: `jest is not recognized`
**Cause:** Jest not installed locally
**Fix:**
```cmd
npm install --save-dev jest ts-jest @types/jest
npm test
```

---

## Verification Checklist

After setup, verify:

- [ ] `node_modules/` folder exists
- [ ] `dist/` folder created by build
- [ ] `npm test` passes (6 tests)
- [ ] Server starts with `npm run dev`
- [ ] `/health` endpoint returns `{ "status": "ok", ... }`
- [ ] Logs created in `logs/` folder
- [ ] No TypeScript compilation errors

---

## Next: Phase 2

Once Phase 1 is verified working, proceed to **Phase 2: Domain Layer**:

```bash
# In your repository, create a new feature branch
git checkout -b phase-2-domain-layer

# Then wait for Phase 2 implementation instructions
```

---

## Project Structure

```
swagger-ai-agent/
├── src/
│   ├── core/
│   │   ├── app.ts (Express app setup)
│   │   ├── server.ts (HTTP server)
│   │   ├── config.ts (Configuration)
│   │   ├── env.ts (Environment loading)
│   │   ├── types.ts (TypeScript interfaces)
│   │   ├── errors/ (Custom error classes)
│   │   └── middlewares/ (Express middleware)
│   ├── api/
│   │   ├── routes/ (API route definitions)
│   │   ├── controllers/ (Controller stubs)
│   │   ├── dto/ (Data transfer objects)
│   │   └── validators/ (Request validators)
│   ├── application/ (Use cases - empty in Phase 1)
│   ├── domain/ (Domain models - empty in Phase 1)
│   ├── infrastructure/
│   │   ├── logging/ (Winston logger)
│   │   ├── swagger/ (Swagger adapters - Phase 3+)
│   │   ├── http/ (HTTP client - Phase 3+)
│   │   ├── mcp/ (MCP integration - Phase 10+)
│   │   ├── llm/ (LLM client - Phase 9+)
│   │   └── persistence/ (Database - Phase 3+)
│   └── tests/ (Unit and integration tests)
├── config/ (Environment-specific config)
├── logs/ (Application logs)
├── package.json
├── tsconfig.json
├── jest.config.js
├── .env*  (Environment files)
└── README.md
```

---

## Tips

- **Watch for TypeScript changes:** Use `npm run build` or `npm run dev`
- **Check logs:** Look in `logs/combined.log` and `logs/error.log`
- **Debug:** Add `console.log()` or set `LOG_LEVEL=debug` in `.env`
- **Hot reload:** `npm run dev` watches for changes automatically

---

Need help? Check:
1. All files are in the correct directories
2. Dependencies are installed (`npm install`)
3. `.env` file exists in project root
4. Node.js version is 16+ (`node --version`)

