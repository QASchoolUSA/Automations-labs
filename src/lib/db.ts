import { createClient } from "@libsql/client";

// For the purpose of this practice site, we'll try to use environment variables
// but fallback to a local file-based SQLite database if they aren't provided.
// This ensures it works "out of the box" both locally and when deployed.
const clientUrl = process.env.TURSO_DATABASE_URL || "file:./local-automation-practice.db";
const authToken = process.env.TURSO_AUTH_TOKEN;

export const db = createClient({
    url: clientUrl,
    authToken: authToken,
});

// A helper to initialize tables if they don't exist
export async function initDb() {
    await db.batch([
        `CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      firstName TEXT NOT NULL,
      lastName TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
        `CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      date TEXT NOT NULL,
      status TEXT NOT NULL,
      notes TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
    )`
    ], "write");
}
