import { NextRequest, NextResponse } from "next/server";
import { VALID_TOKEN } from "@/lib/auth";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { username, password } = body;

        // Hardcoded testing credentials
        if (username === 'admin' && password === 'password123') {
            return NextResponse.json({
                success: true,
                message: "Authentication successful",
                token: VALID_TOKEN
            }, { status: 200 });
        }

        // Delay slightly to simulate a real check and prevent basic timing attacks
        await new Promise(resolve => setTimeout(resolve, 500));

        return NextResponse.json({
            error: "Invalid username or password"
        }, { status: 401 });

    } catch (error: any) {
        return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }
}
