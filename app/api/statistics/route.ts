import { NextResponse } from "next/server";
import { onRequestError } from "@/lib/api-server";
import { prisma } from "@/lib/prisma";
import { createStatisticSchema } from "@/lib/validations";

export const runtime = "nodejs";

export async function POST(request: Request) {
	try {
		const body = await request.json();

		if (Array.isArray(body)) {
			const validatedData = body.map((entry) =>
				createStatisticSchema.parse(entry),
			);
			const entities = await prisma.statistics.createMany({
				data: validatedData,
			});
			return NextResponse.json(entities, { status: 201 });
		}

		const validatedData = createStatisticSchema.parse(body);
		const entity = await prisma.statistics.createMany({
			data: validatedData,
		});
		return NextResponse.json(entity, { status: 201 });
	} catch (error) {
		return onRequestError("statistic", error);
	}
}
