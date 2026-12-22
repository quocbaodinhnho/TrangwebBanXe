// Optional server-only connector for a CRM or a Sheets bridge.
// Configure only a trusted HTTPS endpoint with authenticated access.
export async function syncLead(lead, url, token) {
  if (!url || !token) return;
  if (!url.startsWith("https://")) throw Error("CRM requires HTTPS");
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
      "Idempotency-Key": lead.id,
    },
    body: JSON.stringify(lead),
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) throw Error("CRM delivery failed");
}
