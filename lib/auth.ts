import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "app_session";
const SESSION_DURATION = 7 * 24 * 60 * 60; // 7 days

function sign(value: string) {
	const secret = process.env.APP_SECRET;

	if (!secret) {
		throw new Error("APP_SECRET is not configured");
	}

	return createHmac("sha256", secret).update(value).digest("hex");
}

function safeEqual(a: string, b: string) {
	const aHash = createHmac("sha256", "compare").update(a).digest();
	const bHash = createHmac("sha256", "compare").update(b).digest();

	return timingSafeEqual(aHash, bHash);
}

export async function createSession() {
	const expires = Math.floor(Date.now() / 1000) + SESSION_DURATION;
	const value = String(expires);
	const token = `${value}.${sign(value)}`;

	const cookieStore = await cookies();

	cookieStore.set(COOKIE_NAME, token, {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "strict",
		path: "/",
		maxAge: SESSION_DURATION,
	});
}

export async function isAuthenticated() {
	const cookieStore = await cookies();
	const token = cookieStore.get(COOKIE_NAME)?.value;

	if (!token) return false;

	const [expires, signature, ...rest] = token.split(".");

	if (!expires || !signature || rest.length > 0) return false;

	const expiry = Number(expires);

	if (!Number.isSafeInteger(expiry) || expiry <= Date.now() / 1000) {
		return false;
	}

	return safeEqual(signature, sign(expires));
}

export async function destroySession() {
	const cookieStore = await cookies();
	cookieStore.delete(COOKIE_NAME);
}
