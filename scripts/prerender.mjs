import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

// Render the same component used by the browser; keep static HTML and hydration in sync.
const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
try {
  const { default: App } = await server.ssrLoadModule("/src/App.tsx");
  const html = await readFile("dist/index.html", "utf8");
  const markup = renderToString(createElement(App));
  if (
    !html.includes('<div id="root"></div>') ||
    !markup.includes("TUYUBAHE Edouard")
  ) {
    throw new Error("Prerender did not produce the expected homepage.");
  }
  await writeFile(
    "dist/index.html",
    html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`),
  );
  console.log(
    "Prerendered the homepage with community content and joining links.",
  );
} finally {
  await server.close();
}
