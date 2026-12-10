# AETHER — Integration Blueprint

## Project status

This repository is the starting point for the AETHER unified development environment. The original two application source repositories have not yet been supplied, so no third-party application code has been merged or renamed.

## Product goal

Build one lightweight, Android-first, cross-platform workspace that combines:
- Code creation and editing.
- Project and file management.
- Secure code execution, testing, debugging, and preview.
- AI-assisted creation of websites, apps, and games.
- Controlled self-development of AETHER's own source code.

## Target architecture

1. **Client:** responsive web application and installable PWA; native Android can follow later.
2. **Workspace:** shared projects, file tree, editor, terminal/output, preview, and version history.
3. **AI orchestration:** request understanding, planning, multi-file edits, tool selection, and progress reporting.
4. **Execution service:** isolated, resource-limited cloud sandboxes; never execute untrusted project code in the main application process.
5. **Storage:** cloud-first project storage, small local cache, dependency reuse, and explicit cache limits.
6. **Self-development:** separate development branch/workspace, backups, static checks, tests, security review, preview, approval gates, and rollback before production release.

## Integration rules

- Inspect both source repositories and their licences before copying or adapting code.
- Preserve existing user-facing capabilities and workflows unless a change is required for compatibility, security, or the agreed AETHER branding.
- Compare frameworks, runtime requirements, dependencies, data models, APIs, and overlapping features before merging.
- Reuse compatible modules; isolate or replace incompatible modules rather than forcing a risky merge.
- Keep a source-attribution and licence inventory.
- Do not remove upstream notices or trademarks where the licence requires them.
- Do not claim a feature is working until it has been built and tested.

## Planned delivery stages

1. **Source intake:** receive both repository URLs or source archives; inspect licences, structure, build steps, and runtime requirements.
2. **Compatibility report:** map features, dependencies, overlap, conflicts, and reuse/rebuild decisions.
3. **Architecture and migration:** define module boundaries, shared contracts, data model, and migration plan.
4. **Foundation:** create the responsive client, workspace shell, project/file model, and CI checks.
5. **Application integration:** port compatible editor and execution capabilities in small, tested increments.
6. **AI creation agent:** add planning, code generation/editing, debugging, test execution, and preview workflows.
7. **Self-development:** allow changes only in a separate development workspace with verification and guarded deployment.
8. **Mobile optimization:** test Android browser/PWA behavior, bandwidth, memory, storage, and responsive layouts.
9. **Release:** deploy only after tests, security checks, backup, and explicit release approval.

## Initial acceptance criteria

- One project workspace is shared by editor, AI agent, and runner.
- Projects remain available across supported devices through the same account.
- Untrusted code runs only in isolated sandboxes with CPU, memory, time, and network limits.
- Mobile storage remains small; large builds and heavy dependencies stay in the cloud where practical.
- Every AI code change is reviewable, versioned, testable, and reversible.
- Existing source licences and required notices are respected.

## Current blockers

- Source URL/archive for application A.
- Source URL/archive for application B.
- Confirmation of each source project's licence and permitted rebranding/reuse.
- Preferred first runtime targets (for example, web/JavaScript first, then additional languages).
