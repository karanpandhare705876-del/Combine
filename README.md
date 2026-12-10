# AETHER — Universal Creation Studio

A mobile-first, installable PWA prototype for creating and previewing small browser games and apps without opening a separate code editor.

## Current implementation

- Mobile-first PWA interface and playable static demo.
- OpenCode SDK dependency and Node.js backend scaffold.
- Ollama provider configuration with a Qwen3-Coder default model.
- Project-scoped workspace creation and OpenCode session/prompt API.
- PWA prompt now calls the backend when served by the Node.js service.

## Current implementation boundary

- Responsive mobile-first studio interface.
- Natural-language prompt input and starter templates.
- Project file-list demonstration.
- Playable mini-game preview with touch controls.
- PWA manifest and lightweight service worker.

## Important status

This repository now contains a **PWA plus an initial OpenCode/Ollama backend integration scaffold**. The backend can create project workspaces and send coding tasks to OpenCode sessions. It has not yet been installed, run against a live Ollama model, or verified end-to-end. Secure isolated execution, real automated tests, hosted multi-user authentication, live preview serving and APK packaging are not implemented yet.

## Target architecture

1. **PWA client:** mobile-first interface, project dashboard, chat, file tree, preview and build logs.
2. **Agent orchestrator:** task planning, project context, multi-file patch generation, tool permissions and progress events.
3. **Model gateway:** Ollama-compatible API for self-hosted open models; optional provider adapters. Keep model credentials server-side.
4. **Workspace service:** per-user isolated project storage, version history and Git integration.
5. **Execution sandbox:** ephemeral containers with CPU, memory, time, network and filesystem limits. Never execute generated code on the application server directly.
6. **Verification pipeline:** formatting, type checks, static analysis, dependency/security checks, unit tests, runtime smoke tests and preview health checks.
7. **Preview service:** isolated web preview URL embedded in the AETHER mobile app.
8. **Packaging:** cloud builds for Android APKs; browser games run directly in the mobile preview.
9. **Self-development:** changes to AETHER itself go to a separate development branch, run the same verification pipeline, require approval and support rollback.

## Open-source components to evaluate

- OpenCode for agent workflows.
- Ollama for local/self-hosted model serving.
- Eclipse Theia or Monaco-based editor components for the future IDE.
- Container-based isolated runners for execution.

OpenCode SDK and Ollama are integrated as the initial agent/model layer. Monaco or CodeMirror and a container runner remain candidates for the next IDE/runtime milestones.

## Run

For the static UI shell, use any static HTTP server or GitHub Pages. To use the real OpenCode/Ollama agent, follow [server/README.md](server/README.md), install Node.js dependencies, start Ollama, run `npm start`, and open `http://127.0.0.1:8787`. GitHub Pages alone does not host the backend.

## Security rules

- Never expose model-server credentials in browser code.
- Never run generated code with unrestricted host access.
- Use per-project sandbox isolation, resource quotas and short-lived preview sessions.
- Keep production AETHER separate from AI-modified development copies.


## Development backend

See [server/README.md](server/README.md). The service intentionally binds to loopback only until authentication and an isolated runner are implemented. The default model is `ollama/qwen3-coder:30b`; choose a smaller model if your host cannot run it.
