import { fileURLToPath } from "url";
import path, { dirname } from "path";
import fs from "fs";

const __dirname = fileURLToPath(dirname(import.meta.url));

const file = path.join(__dirname, "db.json");

let db;

if (fs.existsSync(file)) {
  db = JSON.parse(fs.readFileSync(file, "utf-8"));
} else {
  db = {
    students: [],
    courses: [],
  };
}

const updateDatabase = () =>
  fs.writeFileSync(file, JSON.stringify(db, null, 2));

export { db, updateDatabase };
