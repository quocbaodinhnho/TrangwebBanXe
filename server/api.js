import { cars } from "../src/data/cars.js";
import { needs } from "../src/data/site.js";
// A new table preserves any earlier leads with the original schema.
export const schema =
  "CREATE TABLE IF NOT EXISTS enquiries (id TEXT PRIMARY KEY, created_at TEXT DEFAULT CURRENT_TIMESTAMP, name TEXT, phone TEXT, model TEXT, version TEXT, need TEXT, consent INTEGER)";
export const insert =
  "INSERT INTO enquiries(id,name,phone,model,version,need,consent) VALUES (?,?,?,?,?,?,1) ON CONFLICT(id) DO NOTHING";

export async function submit(request, save) {
  const reply = (status) => Response.json({ ok: status === 201 }, { status });
  if (request.method !== "POST") return reply(405);
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return reply(415);
  let input;
  try {
    const raw = await request.text();
    if (raw.length > 2048) return reply(413);
    input = JSON.parse(raw);
  } catch {
    return reply(400);
  }
  const { id, name, phone, model, version, need, consent } = input || {};
  const car = cars.find((c) => c.name === model);
  if (
    typeof id !== "string" ||
    !/^[a-f0-9-]{36}$/.test(id) ||
    typeof name !== "string" ||
    name.trim().length < 2 ||
    name.length > 80 ||
    typeof phone !== "string" ||
    !/^0[35789]\d{8}$/.test(phone) ||
    (!car && model !== "Chưa xác định") ||
    typeof version !== "string" ||
    (version !== "" && (!car || !Object.hasOwn(car.versions, version))) ||
    !needs.includes(need) ||
    consent !== true
  )
    return reply(400);
  const lead = { id, name: name.trim(), phone, model, version, need };
  try {
    await save([id, lead.name, phone, model, version, need], lead);
    return reply(201);
  } catch {
    return reply(500);
  }
}
