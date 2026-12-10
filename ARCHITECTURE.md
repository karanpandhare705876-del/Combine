# AETHER production architecture

## Product requirement

A user describes an app or game in natural language from an Android phone. AETHER plans the task, creates and edits project files, runs checks, launches a preview inside the AETHER app, and reports what passed or failed. The user should not need to open a separate code editor.

## Request lifecycle

1. Validate and clarify the request when requirements are incomplete.
2. Produce a task plan and acceptance criteria.
3. Create an isolated project workspace and a version-control branch.
4. Let the coding agent inspect project context and propose bounded file changes.
5. Run pre-execution checks: syntax/format, type checks, static analysis, dependency audit and policy checks.
6. Execute in a disposable sandbox with strict CPU, memory, wall-clock, filesystem and network limits.
7. Run automated tests and runtime smoke tests.
8. Start a preview service and return a short-lived preview URL to the PWA.
9. Save the project snapshot, logs and test report.
10. For production deployment or APK packaging, require explicit user action and a separate build pipeline.

## Core services

- PWA frontend: chat, project list, build status, preview, file tree and optional read-only code inspection.
- API gateway: authentication, rate limiting, project authorization and request validation.
- Agent orchestrator: planning, tool selection, context assembly, patch generation and progress events.
- Model gateway: Ollama-compatible endpoint; provider keys remain on the server.
- Workspace service: isolated workspaces, object storage, Git commits and rollback.
- Runner service: ephemeral isolated execution workers; no privileged containers and no host mounts.
- Verification service: static checks, tests, dependency/security scans and runtime health checks.
- Preview service: per-build isolated preview origin.
- Build service: Android APK and other platform packaging as a separate asynchronous job.

## Agent tools

The agent may receive narrowly scoped tools such as:
- list_project_files
- read_project_file
- create_project_file
- apply_file_patch
- run_allowed_command
- run_tests
- get_test_results
- start_preview
- inspect_runtime_logs
- create_checkpoint
- restore_checkpoint

Each tool must enforce project-scoped authorization and record an audit event. The model must not receive unrestricted host shell, production secrets or unrestricted network access.

## Model strategy

- Ollama can serve open-weight models on a user-controlled PC or hosted server.
- The Android phone is a thin client; it should not be required to load large model weights.
- Use a model adapter so the model runtime can be replaced without redesigning the product.
- Check model context size, tool-calling quality, code quality, latency and memory before choosing a default.

## Mobile execution

- HTML/CSS/JavaScript games and web apps can run in a sandboxed browser preview embedded in AETHER.
- Native Android apps require a cloud Android build pipeline and an APK download/install step.
- High-end 3D engines may require remote builds and streaming or downloadable artifacts; they cannot be assumed to run smoothly in every mobile browser.

## Self-development safety

- The production application must never be edited in place by its own agent.
- Self-edits happen in a separate development branch and isolated workspace.
- Require backup/checkpoint, static verification, automated tests, security checks and human approval before deployment.
- Keep a rollback path to the last known-good release.
- Source-code modification is not the same as changing model weights.

## Current implementation boundary

The initial repository prototype is a static PWA shell with a small built-in playable demo. It does not yet implement the backend services above. The next engineering milestone is a secure backend + model gateway + isolated workspace/runner, then connect the PWA to those APIs.
