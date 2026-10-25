import { timingSafeEqual, createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { createSession } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
	try {
		const { password } = await request.json();

		const expected = process.env.APP_PASSWORD;

		if (typeof password !== "string" || !expected) {
			return NextResponse.json({ error: "Invalid password" }, { status: 401 });
		}

		const actualHash = createHash("sha256").update(password).digest();

		const expectedHash = createHash("sha256").update(expected).digest();

		if (!timingSafeEqual(actualHash, expectedHash)) {
			return NextResponse.json({ error: "Invalid password" }, { status: 401 });
		}

		await createSession();

		return NextResponse.json({ success: true });
	} catch {
		return NextResponse.json({ error: "Login failed" }, { status: 400 });
	}
}
