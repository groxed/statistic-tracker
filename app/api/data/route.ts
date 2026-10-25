import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET() {
	if (!(await isAuthenticated())) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	try {
		const [statistics, events] = await Promise.all([
			prisma.statistics.findMany({
				orderBy: { date: "desc" },
			}),
			prisma.events.findMany({
				orderBy: { date: "desc" },
			}),
		]);

		return NextResponse.json({
			statistics: statistics.map((item) => ({
				...item,
				id: item.id.toString(),
			})),
			events: events.map((item) => ({
				...item,
				id: item.id.toString(),
			})),
		});
	} catch (error) {
		console.error("Failed to fetch data:", error);

		return NextResponse.json(
			{ error: "Failed to fetch data" },
			{ status: 500 },
		);
	}
}
