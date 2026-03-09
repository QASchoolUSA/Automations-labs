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
            sql: "SELECT b.*, u.firstName, u.lastName, u.email FROM bookings b JOIN users u ON b.userId = u.id WHERE b.id = ?",
            args: [id]
        });

        if (result.rows.length === 0) {
            return NextResponse.json({ error: "Booking not found" }, { status: 404 });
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
        const { date, status, notes } = body;

        const existing = await db.execute({
            sql: "SELECT * FROM bookings WHERE id = ?",
            args: [id]
        });

        if (existing.rows.length === 0) {
            return NextResponse.json({ error: "Booking not found" }, { status: 404 });
        }

        const newDate = date || existing.rows[0].date;
        const newStatus = status || existing.rows[0].status;
        const newNotes = notes !== undefined ? notes : existing.rows[0].notes;

        await db.execute({
            sql: "UPDATE bookings SET date = ?, status = ?, notes = ? WHERE id = ?",
            args: [newDate, newStatus, newNotes, id]
        });

        return NextResponse.json({ id, date: newDate, status: newStatus, notes: newNotes });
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

        const existing = await db.execute({
            sql: "SELECT id FROM bookings WHERE id = ?",
            args: [id]
        });

        if (existing.rows.length === 0) {
            return NextResponse.json({ error: "Booking not found to delete" }, { status: 404 });
        }

        await db.execute({
            sql: "DELETE FROM bookings WHERE id = ?",
            args: [id]
        });

        return new NextResponse(null, { status: 204 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
