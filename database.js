import Database from "better-sqlite3";
import { readFileSync } from "node:fs";

const db = new Database("data/products.sqlite");

const schema = readFileSync(
    new URL("./data/database.sql", import.meta.url),
    "utf8"
);

db.exec(schema);

export default db;