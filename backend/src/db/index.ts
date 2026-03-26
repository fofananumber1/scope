import Database from "better-sqlite3";

const db = new Database("data/shscope.db");

export { db };
