import Fastify from "fastify";
import fs from "fs";
import path from "path";
import { db }  from "./db/index.js";

const app = Fastify();

const schemaPath = path.join(__dirname, "db", "schema.sql");
db.exec(fs.readFileSync(schemaPath, "utf-8"));

app.get("/health", async () => {
    return { status: "ok" };
});

const start = async () => {
    try {
        await app.listen({ port: 3001 });
        console.log("Server running on http://localhost:3001");
    } catch (err) {
        app.log.error(err);
        process.exit(1);
    }
};

start();
