import { NextRequest } from "next/server";

export const VALID_TOKEN = "autolab-bearer-token-123";

/**
 * Validates the Authorization header of a request.
 * Expects "Bearer autolab-bearer-token-123"
 */
export function validateToken(req: NextRequest): boolean {
    const authHeader = req.headers.get("authorization");
    if (!authHeader) return false;

    // Check if it matches exactly "Bearer autolab-bearer-token-123"
    return authHeader === `Bearer ${VALID_TOKEN}`;
}
