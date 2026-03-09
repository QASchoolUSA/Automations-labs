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

        // Support filtering: ?firstname=...&lastname=...&phone=...
        const url = new URL(req.url);
        const firstName = url.searchParams.get("firstname");
        const lastName = url.searchParams.get("lastname");
        // Phone we'll assume might be in 'notes' or a generic search field since we don't have phone in users model atm
        const queryParts = ["SELECT b.*, u.firstName, u.lastName, u.email FROM bookings b JOIN users u ON b.userId = u.id"];
        const conditions: string[] = [];
        const args: any[] = [];

        if (firstName) {
            conditions.push("u.firstName LIKE ?");
            args.push(`%${firstName}%`);
        }
        if (lastName) {
            conditions.push("u.lastName LIKE ?");
            args.push(`%${lastName}%`);
        }

        if (conditions.length > 0) {
            queryParts.push("WHERE");
            queryParts.push(conditions.join(" AND "));
        }

        queryParts.push("ORDER BY b.createdAt DESC");

        const result = await db.execute({
            sql: queryParts.join(" "),
            args
        });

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
        const { userId, date, status, notes } = body;

        if (!userId || !date || !status) {
            return NextResponse.json({ error: "Missing required fields (userId, date, status)" }, { status: 400 });
        }

        // Verify user exists first
        const userCheck = await db.execute({
            sql: "SELECT id FROM users WHERE id = ?",
            args: [userId]
        });

        if (userCheck.rows.length === 0) {
            return NextResponse.json({ error: "User does not exist" }, { status: 400 });
        }

        const id = crypto.randomUUID();

        await db.execute({
            sql: "INSERT INTO bookings (id, userId, date, status, notes) VALUES (?, ?, ?, ?, ?)",
            args: [id, userId, date, status, notes || null]
        });

        return NextResponse.json({ id, userId, date, status, notes }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
