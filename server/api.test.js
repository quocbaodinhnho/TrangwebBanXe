import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { submit, insert, schema } from "./api.js";
test("Validate, save and retry", async () => {
  const db = new DatabaseSync(":memory:");
  db.exec(schema);
  const data = {
    name: "Khách thử",
    id: crypto.randomUUID(),
    phone: "0900000000",
    model: "Accent",
    version: "1.5 MT",
    need: "Nhận báo giá",
    consent: true,
  };
  const request = (change = {}) =>
    new Request("http://localhost/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, ...change }),
    });
  const save = (row) => db.prepare(insert).run(...row);
  for (const change of [
    { phone: "1234" },
    { model: "abc" },
    { version: "Exclusive" },
    { consent: false },
    { name: " " },
  ])
    assert.equal((await submit(request(change), save)).status, 400);
  assert.equal(
    (
      await submit(request(), () => {
        throw Error();
      })
    ).status,
    500,
  );
  for (let i = 0; i < 2; i++)
    assert.equal((await submit(request(), save)).status, 201);
  assert.deepEqual(
    db
      .prepare("SELECT model FROM enquiries")
      .all()
      .map((row) => row.model),
    ["Accent"],
  );
  db.close();
});
import { cars } from "../src/data/cars.js";
import { estimate } from "../src/utils/money.js";
import { existsSync } from "node:fs";
test("Valid catalogue and gallery", () => {
  assert.equal(new Set(cars.map((c) => c.id)).size, cars.length);
  assert.ok(cars.length >= 10);
  for (const c of cars) {
    assert.ok(Object.keys(c.versions).length >= 2);
    assert.ok(existsSync("public/images/" + c.id + ".webp"));
    for (const img of c.images)
      assert.ok(existsSync("public/images/gallery/" + img + ".webp"));
  }
});
test("Palisade Hybrid is distinct from diesel and supports all Vietnamese trims", async () => {
  const hybrid = cars.find((c) => c.id === "palisade-hybrid");
  assert.ok(cars.some((c) => c.id === "palisade" && c.name !== hybrid.name));
  assert.deepEqual(
    Object.keys(hybrid.specsByVersion),
    Object.keys(hybrid.versions),
  );
  assert.equal(hybrid.start, Math.min(...Object.values(hybrid.versions)));
  assert.equal(hybrid.imageLabels.length, hybrid.images.length + 1);
  assert.equal(Object.keys(hybrid.versions).length, 3);
  for (const [version, price] of Object.entries(hybrid.versions)) {
    assert.equal(estimate(price, 0, 0, 0, 0), price);
    const request = new Request("http://localhost/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: crypto.randomUUID(),
        name: "Khách thử",
        phone: "0900000000",
        model: hybrid.name,
        version,
        need: "Nhận báo giá",
        consent: true,
      }),
    });
    const res = await submit(request, (row) => assert.equal(row[4], version));
    assert.equal(res.status, 201);
  }
});
test("Estimate incomplete, zero fees and totals", () => {
  assert.equal(estimate(100, "", 1, 2, 3), null);
  assert.equal(estimate(100, 0, 0, 0, 0), 100);
  assert.equal(
    estimate(500000000, 50000000, 2000000, 300000, 1000000),
    553300000,
  );
});
