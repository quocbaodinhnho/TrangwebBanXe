import { defineConfig } from "vite";
import { syncLead } from "./server/crm.js";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { schema, insert, submit } from "./server/api.js";

function localApi(server) {
  mkdirSync(".data", { recursive: true });
  const db = new DatabaseSync(".data/leads.sqlite");
  db.exec(schema);
  server.httpServer?.once("close", () => db.close());
  server.middlewares.use("/api/leads", async (req, res) => {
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
      const result = db.prepare(insert).run(...row);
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
export default defineConfig({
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
});
