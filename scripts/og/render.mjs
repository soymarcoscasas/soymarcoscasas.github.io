// Genera public/images/og.png (1200x630, modo oscuro) con Chrome sin ventana, usando la web
// compilada en out/ (mismas fuentes y colores) y los textos de src/content/profile.ts.
// Uso: npm run build && npm run og
// Requisitos: Google Chrome instalado (o la variable CHROME_PATH) y Node.js 22.18 o superior,
// que puede leer profile.ts directamente. No usa dependencias.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { profile } from "../../src/content/profile.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const outDir = path.join(root, "out");
const outputFile = path.join(root, "public/images/og.png");
const WIDTH = 1200;
const HEIGHT = 630;

const chromePath =
  process.env.CHROME_PATH ??
  [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
  ].find((candidate) => fs.existsSync(candidate));

if (!fs.existsSync(path.join(outDir, "index.html"))) {
  throw new Error("No existe out/index.html: ejecuta antes npm run build.");
}
if (!chromePath) {
  throw new Error("No encuentro Chrome: indica su ruta en la variable CHROME_PATH.");
}

const index = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
const fontClasses = index.match(/<html[^>]*class="([^"]+)"/)?.[1];
const css = index.match(/href="(\/_next\/static\/[^"]+\.css)"/)?.[1];
const canonical = index.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
if (!fontClasses || !css || !canonical) {
  throw new Error("No encuentro las fuentes, el CSS o la URL canónica en out/index.html.");
}

const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const page = fs
  .readFileSync(path.join(here, "template.html"), "utf8")
  .replace("__FONT_CLASSES__", fontClasses)
  .replace("__CSS__", css)
  .replace("__HOST__", escape(new URL(canonical).host))
  .replace("__NAME__", escape(profile.name))
  .replace("__HEADLINE__", escape(profile.headline))
  .replace("__TAGLINE__", escape(profile.tagline));

const types = { ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2" };
const server = http.createServer((request, response) => {
  const url = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  if (url === "/__og.html") {
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(page);
    return;
  }
  const file = path.join(outDir, url);
  if (!file.startsWith(outDir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" });
  fs.createReadStream(file).pipe(response);
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const pageUrl = `http://127.0.0.1:${server.address().port}/__og.html`;

const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "og-chrome-"));
const debugPort = 9400 + Math.floor(Math.random() * 500);
const chrome = spawn(
  chromePath,
  ["--headless=new", `--remote-debugging-port=${debugPort}`, `--user-data-dir=${profileDir}`, "--no-first-run", "--hide-scrollbars", "about:blank"],
  { stdio: "ignore" },
);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

try {
  let socket;
  for (let attempt = 0; attempt < 50 && !socket; attempt++) {
    await sleep(200);
    try {
      const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
      const target = targets.find((item) => item.type === "page");
      if (target) socket = new WebSocket(target.webSocketDebuggerUrl);
    } catch {
      // Chrome todavía está arrancando.
    }
  }
  if (!socket) throw new Error("Chrome no ha respondido.");
  if (socket.readyState !== WebSocket.OPEN) {
    await new Promise((resolve) => socket.addEventListener("open", resolve, { once: true }));
  }

  let nextId = 0;
  const pending = new Map();
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    pending.get(message.id)?.(message);
    pending.delete(message.id);
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++nextId;
      pending.set(id, (message) => (message.error ? reject(new Error(message.error.message)) : resolve(message.result)));
      socket.send(JSON.stringify({ id, method, params }));
    });

  await send("Emulation.setDeviceMetricsOverride", { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "dark" }] });
  await send("Page.enable");
  await send("Page.navigate", { url: pageUrl });
  await sleep(1000);
  await send("Runtime.evaluate", { expression: "document.fonts.ready.then(() => true)", awaitPromise: true });
  const { data } = await send("Page.captureScreenshot", {
    format: "png",
    clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT, scale: 1 },
  });
  fs.writeFileSync(outputFile, Buffer.from(data, "base64"));
  socket.close();
  console.log(`Generada ${path.relative(root, outputFile)} (${Math.round(fs.statSync(outputFile).size / 1024)} KB).`);
} finally {
  chrome.kill();
  server.close();
  await sleep(300);
  fs.rmSync(profileDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
