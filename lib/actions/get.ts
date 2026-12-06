"use server";

import { onRequestError } from "@/lib/api-server";
import { prisma } from "@/lib/prisma";

export async function getAll() {
	try {
		const [statistics, events] = await Promise.all([
			prisma.statistics.findMany({
				orderBy: { date: "desc" },
			}),
			prisma.events.findMany({
				orderBy: { date: "desc" },
			}),
		]);

		return { statistics, events };
	} catch (error) {
		onRequestError("all", error);
		throw new Error();
	}
}

export async function getStock() {
	try {
		return await prisma.stock.findMany();
	} catch (error) {
		onRequestError("stock", error);
		throw new Error();
	}
}
