import { NextRequest, NextResponse } from "next/server";
import { db, initDb } from "@/lib/db";
import crypto from "crypto";
import { validateToken } from "@/lib/auth";

export async function GET(req: NextRequest) {
    try {
        if (!validateToken(req)) {
            return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
        }
        await initDb();

        const result = await db.execute("SELECT * FROM users ORDER BY createdAt DESC");
        return NextResponse.json({ data: result.rows });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        if (!validateToken(req)) {
            return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
        }
        await initDb();

        const body = await req.json();
        const { firstName, lastName, email } = body;

        if (!firstName || !lastName || !email) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const id = crypto.randomUUID();

        try {
            await db.execute({
                sql: "INSERT INTO users (id, firstName, lastName, email) VALUES (?, ?, ?, ?)",
                args: [id, firstName, lastName, email]
            });

            return NextResponse.json({ id, firstName, lastName, email }, { status: 201 });
        } catch (dbError: any) {
            if (dbError.message.includes("UNIQUE constraint failed")) {
                return NextResponse.json({ error: "Email already exists" }, { status: 409 });
            }
            throw dbError;
        }
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
