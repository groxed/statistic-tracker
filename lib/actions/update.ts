"use server";

import { revalidatePath } from "next/cache";
import { onRequestError } from "@/lib/api-server";
import { prisma } from "@/lib/prisma";
import {
	type UpdateEventInput,
	type UpdateStatisticInput,
	updateEventSchema,
	updateStatisticSchema,
} from "@/lib/validations";
import { type UpdateStockInput, updateStockSchema } from "../validations/stock";
import { calculateRunsOutOn } from "./helpers";

export async function updateEvent(id: number, data: UpdateEventInput) {
	try {
		const validatedData = updateEventSchema.parse(data);

		revalidatePath("/");
		return await prisma.events.update({
			data: validatedData,
			where: { id },
		});
	} catch (error) {
		onRequestError("event", error);
		throw new Error();
	}
}

export async function updateStatistic(id: number, data: UpdateStatisticInput) {
	try {
		const validatedData = updateStatisticSchema.parse(data);

		revalidatePath("/");
		return await prisma.statistics.update({
			data: validatedData,
			where: { id },
		});
	} catch (error) {
		onRequestError("statistic", error);
		throw new Error();
	}
}

export async function updateStock(id: bigint, data: UpdateStockInput) {
	try {
		const validatedData = updateStockSchema.parse(data);

		await prisma.stock.update({
			data: {
				...validatedData,
				runsOutOn: calculateRunsOutOn(
					validatedData.amount,
					validatedData.dailyAmount,
				),
			},
			where: { id },
		});
		revalidatePath("/stock");
	} catch (error) {
		onRequestError("stock", error);
		throw new Error();
	}
}
