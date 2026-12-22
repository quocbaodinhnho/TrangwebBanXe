import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { mkdirSync } from "node:fs";
import { schema, insert, submit } from "./server/api.js";
import { syncLead } from "./server/crm.js";

async function localApi(server) {
  const { DatabaseSync } = await import("node:sqlite");
  mkdirSync(".data", { recursive: true });
  const db = new DatabaseSync(".data/leads.sqlite");
  db.exec(schema);
  const save = db.prepare(insert);
  server.httpServer?.once("close", () => db.close());
  server.middlewares.use("/api/leads", async (req, res) => {
    if (req.method !== "POST") {
      res.writeHead(405, { Allow: "POST" }).end();
      return;
    }
    let body = "";
    req.setEncoding("utf8");
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 2048) {
        res.writeHead(413).end();
        return;
      }
    }
    const request = new Request("http://localhost/api/leads", {
      method: req.method,
      headers: req.headers,
      body: body || undefined,
    });
    const response = await submit(request, (row, lead) => {
      const result = save.run(...row);
      if (result.changes)
        syncLead(lead, process.env.CRM_URL, process.env.CRM_TOKEN).catch(() =>
          console.error("CRM sync failed", lead.id),
        );
    });
    res
      .writeHead(response.status, { "Content-Type": "application/json" })
      .end(await response.text());
  });
}
export default defineConfig(({ mode }) => {
  // npm run build tạo trang tĩnh. Dev và Worker chạy ở đường dẫn gốc.
  const githubPages = mode === "production";
  return {
    base: githubPages ? "/TrangwebBanXe/" : "/",
    define: { "import.meta.env.GITHUB_PAGES": JSON.stringify(githubPages) },
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "local-leads",
        configureServer: localApi,
        configurePreviewServer: localApi,
      },
    ],
    build: { outDir: "dist/client", emptyOutDir: true },
    server: {
      fs: { deny: ["**/.data/**", "**/.env*", "**/.git/**", "**/*.{crt,pem}"] },
    },
  };
});
