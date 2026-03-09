import { NextRequest, NextResponse } from "next/server";
import { db, initDb } from "@/lib/db";
import { validateToken } from "@/lib/auth";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        if (!validateToken(req)) {
            return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
        }
        await initDb();
        const id = (await params).id;

        const result = await db.execute({
            sql: "SELECT * FROM users WHERE id = ?",
            args: [id]
        });

        if (result.rows.length === 0) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        return NextResponse.json({ data: result.rows[0] });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        if (!validateToken(req)) {
            return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
        }
        await initDb();
        const id = (await params).id;
        const body = await req.json();
        const { firstName, lastName, email } = body;

        const existing = await db.execute({
            sql: "SELECT * FROM users WHERE id = ?",
            args: [id]
        });

        if (existing.rows.length === 0) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        const newFirst = firstName || existing.rows[0].firstName;
        const newLast = lastName || existing.rows[0].lastName;
        const newEmail = email || existing.rows[0].email;

        try {
            await db.execute({
                sql: "UPDATE users SET firstName = ?, lastName = ?, email = ? WHERE id = ?",
                args: [newFirst, newLast, newEmail, id]
            });
            return NextResponse.json({ id, firstName: newFirst, lastName: newLast, email: newEmail });
        } catch (e: any) {
            if (e.message.includes("UNIQUE constraint failed")) {
                return NextResponse.json({ error: "Email already exists" }, { status: 409 });
            }
            throw e;
        }

    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        if (!validateToken(req)) {
            return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
        }
        await initDb();
        const id = (await params).id;

        // First check if it exists
        const existing = await db.execute({
            sql: "SELECT id FROM users WHERE id = ?",
            args: [id]
        });

        if (existing.rows.length === 0) {
            return NextResponse.json({ error: "User not found to delete" }, { status: 404 });
        }

        await db.execute({
            sql: "DELETE FROM users WHERE id = ?",
            args: [id]
        });

        return new NextResponse(null, { status: 204 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
