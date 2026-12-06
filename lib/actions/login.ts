"use server";

import bcrypt from "bcrypt";
import { NextResponse } from "next/server";
import { createSession } from "@/lib/auth";

interface Credentials {
	password: string;
}

async function verifySecret(plainText: string, hash: string) {
	try {
		return await bcrypt.compare(plainText, hash);
	} catch (error) {
		console.error("Error during comparison:", error);
		return false;
	}
}

export async function login(credentials: Credentials) {
	try {
		const { password } = credentials;
		const expected = process.env.APP_PASSWORD;

		if (typeof password !== "string" || !expected) {
			return NextResponse.json({ error: "Invalid password" }, { status: 401 });
		}
		if (!verifySecret(password, expected)) {
			return NextResponse.json({ error: "Invalid password" }, { status: 401 });
		}

		await createSession();

		return NextResponse.json({ success: true });
	} catch {
		return NextResponse.json({ error: "Login failed" }, { status: 400 });
	}
}
