import { NextRequest, NextResponse } from "next/server";

async function hasValidSession(request: NextRequest) {
	const token = request.cookies.get("app_session")?.value;
	const secret = process.env.APP_SECRET;

	if (!token || !secret) return false;

	const [expires, signature, ...rest] = token.split(".");
	if (!expires || !signature || rest.length > 0) return false;

	const expiry = Number(expires);
	if (!Number.isSafeInteger(expiry) || expiry <= Date.now() / 1000) {
		return false;
	}

	const key = await crypto.subtle.importKey(
		"raw",
		new TextEncoder().encode(secret),
		{ name: "HMAC", hash: "SHA-256" },
		false,
		["sign"],
	);

	const signed = await crypto.subtle.sign(
		"HMAC",
		key,
		new TextEncoder().encode(expires),
	);

	const expectedSignature = Array.from(new Uint8Array(signed))
		.map((byte) => byte.toString(16).padStart(2, "0"))
		.join("");

	return signature === expectedSignature;
}

export async function proxy(request: NextRequest) {
	const { pathname } = request.nextUrl;

	// Public login page and login endpoint.
	if (pathname === "/login" || pathname === "/api/login") {
		return NextResponse.next();
	}

	if (await hasValidSession(request)) {
		return NextResponse.next();
	}

	// API requests should receive JSON, not a page redirect.
	if (pathname.startsWith("/api/")) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	// Redirect browser navigation to the login page.
	const loginUrl = new URL("/login", request.url);
	loginUrl.searchParams.set("from", pathname);

	return NextResponse.redirect(loginUrl);
}

export const config = {
	matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
