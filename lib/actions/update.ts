"use server";
import { onRequestError } from "@/lib/api-server";
import { prisma } from "@/lib/prisma";
import {
	type UpdateEventInput,
	updateEventSchema,
	type UpdateStatisticInput,
	updateStatisticSchema,
} from "@/lib/validations";
import { revalidatePath } from "next/cache";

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
