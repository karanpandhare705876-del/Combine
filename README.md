# AETHER — Universal Creation Studio

A mobile-first, installable PWA prototype for creating and previewing small browser games and apps without opening a separate code editor.

## Current prototype

- Responsive mobile-first studio interface.
- Natural-language prompt input and starter templates.
- Project file-list demonstration.
- Playable mini-game preview with touch controls.
- PWA manifest and lightweight service worker.

## Important status

This repository currently contains a **front-end prototype**, not the complete autonomous AI coding platform. The demo uses built-in starter templates; it does not yet call Ollama/OpenCode, create arbitrary server-side project files, execute untrusted code, or run a cloud test pipeline. The visible build activity is a prototype flow, not a claim that an AI model has completed those operations.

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

These are architecture candidates, not integrated dependencies in this prototype.

## Run

Serve this folder with any static HTTP server or publish it as a static site. Open it in a mobile browser and use Add to Home Screen if available.

## Security rules

- Never expose model-server credentials in browser code.
- Never run generated code with unrestricted host access.
- Use per-project sandbox isolation, resource quotas and short-lived preview sessions.
- Keep production AETHER separate from AI-modified development copies.
