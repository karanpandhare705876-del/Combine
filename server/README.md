# AETHER OpenCode + Ollama gateway

This is the first real backend integration layer for the AETHER PWA.

## What is integrated

- `@opencode/sdk` embeds the OpenCode coding agent inside the AETHER Node.js service.
- OpenCode is configured to use an Ollama model.
- `POST /api/agent/run` creates a project workspace, creates/reuses an OpenCode session, sends the user's task to the agent, and returns the agent result plus the project file list.
- `GET /api/health` reports the configured provider and model.
- `GET /api/projects/:projectId/files` lists files in one workspace.
- The backend serves the PWA from the same origin.

## Setup (development only)

1. Install Node.js 22 or newer.
2. Install Ollama and start its service.
3. Pull a coding model that fits the server's RAM/VRAM. The default is `qwen3-coder:30b`; this is a large model and may not fit modest hardware. Choose a smaller Ollama coding model when needed.
4. Install dependencies with `npm install`.
5. Copy `.env.example` to `.env` and adjust values if needed.
6. Run `npm start`.
7. Open `http://127.0.0.1:8787`.

OpenCode's Ollama provider discovers models through Ollama. The AETHER config uses the Ollama OpenAI-compatible endpoint. The selected model must exist in Ollama.

## Important limits

This is an integration scaffold, not a production deployment.

- The service intentionally binds only to loopback. It refuses public/LAN binding.
- OpenCode tools can edit files and may run commands. This development gateway is not a hardened multi-tenant sandbox.
- Do not expose it to the internet or run it with valuable secrets.
- The isolated container/VM runner, authentication, per-user authorization, durable project storage, streaming progress, automated test pipeline, and Android APK build service are not implemented yet.
- The PWA can send real requests to this backend only when served by it. A static GitHub Pages deployment cannot access this private local service automatically.
- A cloud deployment for phone-only access must add authentication and a disposable isolated runner before public exposure.

## Why OpenCode

OpenCode is an MIT-licensed open-source coding agent with an SDK designed to embed its session and prompt workflow into another application. Ollama documents direct OpenCode integration and model discovery. AETHER keeps its own mobile UI and uses OpenCode as the coding engine rather than trying to copy the entire OpenCode editor into one giant source file.
