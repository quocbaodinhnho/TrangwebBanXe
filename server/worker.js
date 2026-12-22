import { syncLead } from "./crm.js";
import { schema, insert, submit } from "./api.js";
export default {
  async fetch(request, env, ctx) {
    const path = new URL(request.url).pathname;
    if (path === "/api/leads")
      return submit(request, async (row, lead) => {
        await env.DB.prepare(schema).run();
        const result = await env.DB.prepare(insert)
          .bind(...row)
          .run();
        if (result.meta.changes)
          ctx.waitUntil(
            syncLead(lead, env.CRM_URL, env.CRM_TOKEN).catch(() =>
              console.error("CRM sync failed", lead.id),
            ),
          );
      });
    const file = assets[path === "/" ? "/index.html" : path];
    if (!file) return new Response("Không tìm thấy trang", { status: 404 });
    return new Response(
      Uint8Array.from(atob(file[1]), (c) => c.charCodeAt(0)),
      {
        headers: {
          "Content-Type": file[0],
          "Cache-Control": path.startsWith("/assets/")
            ? "public,max-age=31536000,immutable"
            : path.startsWith("/images/")
              ? "public,max-age=86400"
              : "no-cache",
        },
      },
    );
  },
};
