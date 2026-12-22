import { DatabaseSync } from "node:sqlite";
import { existsSync } from "node:fs";
const file = ".data/leads.sqlite";
if (existsSync(file)) {
  const db = new DatabaseSync(file, { readOnly: true });
  console.table(
    db
      .prepare(
        "SELECT created_at,name,phone,model,version,need FROM enquiries ORDER BY rowid DESC",
      )
      .all(),
  );
  db.close();
} else console.log("Chưa có dữ liệu cục bộ.");
