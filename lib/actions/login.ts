"use server";

import bcrypt from "bcrypt";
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

		if (
			typeof password !== "string" ||
			!expected ||
			!(await verifySecret(password, expected))
		) {
			return { success: false, error: "Invalid password" };
		}

		await createSession();
		return { success: true };
	} catch {
		return { success: false, error: "Login failed" };
	}
}
