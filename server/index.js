import express from "express";
import { OpenCode } from "@opencode/sdk";
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const host = process.env.AETHER_HOST || "127.0.0.1";
const port = Number(process.env.AETHER_PORT || 8787);
const workspaceRoot = path.resolve(process.env.AETHER_WORKSPACES_ROOT || path.join(root, "workspaces"));
const ollamaHost = process.env.OLLAMA_HOST || "http://127.0.0.1:11434";
const model = process.env.AETHER_MODEL || "ollama/qwen3-coder:30b";

if (!["127.0.0.1", "::1", "localhost"].includes(host)) {
  console.error("Refusing non-loopback bind: public access requires an authenticated gateway and isolated runner.");
  process.exit(1);
}

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "32kb" }));

const opencode = await OpenCode.create();
const sessions = new Map();

function validProjectId(value) {
  return typeof value === "string" && /^[a-zA-Z0-9_-]{1,48}$/.test(value);
}

function projectDirectory(projectId) {
  if (!validProjectId(projectId)) throw new Error("Invalid project ID.");
  const directory = path.resolve(workspaceRoot, projectId);
  if (!directory.startsWith(workspaceRoot + path.sep)) throw new Error("Workspace path rejected.");
  return directory;
}

async function listFiles(directory, relative = "", depth = 0, output = []) {
  if (depth > 4 || output.length >= 200) return output;
  let entries = [];
  try { entries = await readdir(path.join(directory, relative), { withFileTypes: true }); }
  catch { return output; }
  for (const entry of entries) {
    if (entry.name.startsWith(".") || ["node_modules", "dist", "build"].includes(entry.name)) continue;
    const child = path.posix.join(relative, entry.name);
    if (entry.isDirectory()) await listFiles(directory, child, depth + 1, output);
    else output.push(child);
    if (output.length >= 200) break;
  }
  return output;
}

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "aether-opencode-gateway",
    agent: "OpenCode SDK",
    provider: "Ollama",
    model,
    ollamaHost,
    execution: "development-only; no isolated runner yet"
  });
});

app.post("/api/agent/run", async (req, res) => {
  const { projectId, prompt } = req.body || {};
  if (!validProjectId(projectId)) return res.status(400).json({ error: "projectId must contain 1–48 letters, numbers, _ or -." });
  if (typeof prompt !== "string" || !prompt.trim() || prompt.length > 6000) {
    return res.status(400).json({ error: "Prompt must be 1–6000 characters." });
  }

  let directory;
  try {
    directory = projectDirectory(projectId);
    await mkdir(directory, { recursive: true });
    const config = {
      $schema: "https://opencode.ai/config.json",
      model,
      providers: {
        ollama: {
          name: "Ollama",
          npm: "@ai-sdk/openai-compatible",
          options: { baseURL: ollamaHost.replace(/\/$/, "") + "/v1" },
          models: { [model.replace(/^ollama\//, "")]: { name: model.replace(/^ollama\//, "") } }
        }
      }
    };
    await writeFile(path.join(directory, "opencode.json"), JSON.stringify(config, null, 2), { flag: "wx" }).catch(error => {
      if (error.code !== "EEXIST") throw error;
    });

    let sessionID = sessions.get(projectId);
    if (!sessionID) {
      const session = await opencode.sessions.create({ location: { directory } });
      sessionID = session.id;
      sessions.set(projectId, sessionID);
    }

    const result = await opencode.sessions.prompt({
      sessionID,
      text: [
        "You are the AETHER project coding agent.",
        "Work only inside the current project directory.",
        "Understand the request, inspect existing files, and make the requested project changes.",
        "Prefer small, complete, maintainable web projects that work on mobile.",
        "Do not claim tests passed unless you actually ran them and observed the result.",
        "Do not access secrets, credentials, parent directories, or unrelated projects.",
        "User request:",
        prompt.trim()
      ].join("\n\n")
    });

    const files = await listFiles(directory);
    res.json({ ok: true, projectId, sessionID, result, files, note: "Agent response completed. Runtime execution is not yet isolated; do not expose this development server publicly." });
  } catch (error) {
    console.error("AETHER agent request failed:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : "Agent request failed." });
  }
});

app.get("/api/projects/:projectId/files", async (req, res) => {
  try {
    const directory = projectDirectory(req.params.projectId);
    res.json({ projectId: req.params.projectId, files: await listFiles(directory) });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Serve only the public PWA entry points. Do not expose server source, .env,
// workspaces, package files, or repository metadata as static assets.
app.get("/", (_req, res) => res.sendFile(path.join(root, "index.html")));
app.get("/manifest.webmanifest", (_req, res) => res.sendFile(path.join(root, "manifest.webmanifest")));
app.get("/sw.js", (_req, res) => res.sendFile(path.join(root, "sw.js")));
app.get("/aether-icon.svg", (_req, res) => res.sendFile(path.join(root, "aether-icon.svg")));

const server = app.listen(port, host, () => {
  console.log(`AETHER backend listening at http://${host}:${port}`);
  console.log(`Workspace root: ${workspaceRoot}`);
  console.log(`OpenCode model: ${model}`);
});

async function shutdown() {
  server.close();
  await opencode.close();
  process.exit(0);
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
