"use server";

import { revalidatePath } from "next/cache";
import type { StatEntry } from "@/app/types";
import { onRequestError } from "@/lib/api-server";
import { prisma } from "@/lib/prisma";
import {
	type CreateEventInput,
	type CreateStatisticInput,
	createEventSchema,
	createStatisticSchema,
} from "@/lib/validations";
import { type CreateStockInput, createStockSchema } from "../validations/stock";
import { calculateRunsOutOn } from "./helpers";

export async function createBulk(data: StatEntry[]) {
	try {
		await Promise.all([
			prisma.events.deleteMany(),
			prisma.statistics.deleteMany(),
		]);

		const createStatisticsData: CreateStatisticInput[] = [];
		const createEventsData: CreateEventInput[] = [];

		data.forEach((entry) => {
			if (entry.isEvent) {
				const event = createEventSchema.parse({
					date: new Date(entry.date),
					name: entry.eventName || "",
				});
				createEventsData.push(event);
				return;
			}

			const statistic = createStatisticSchema.parse({
				date: new Date(entry.date),
				value: entry.value,
				is_checkpoint: !!entry.isCheckpoint,
			});
			createStatisticsData.push(statistic);
		});

		const [events, statistics] = await Promise.all([
			prisma.events.createMany({
				data: createEventsData,
			}),
			prisma.statistics.createMany({
				data: createStatisticsData,
			}),
		]);

		revalidatePath("/");
		return { events, statistics };
	} catch (error) {
		onRequestError("event", error);
		throw new Error();
	}
}

export async function createEvent(data: CreateEventInput) {
	try {
		const validatedData = createEventSchema.parse(data);

		revalidatePath("/");
		return await prisma.events.create({
			data: validatedData,
		});
	} catch (error) {
		onRequestError("event", error);
		throw new Error();
	}
}

export async function createStatistic(data: CreateStatisticInput) {
	try {
		const validatedData = createStatisticSchema.parse(data);

		revalidatePath("/");
		return await prisma.statistics.create({
			data: validatedData,
		});
	} catch (error) {
		onRequestError("statistic", error);
		throw new Error();
	}
}

export async function createStockItem(data: CreateStockInput) {
	try {
		const validatedData = createStockSchema.parse(data);

		revalidatePath("/stock");
		return await prisma.stock.create({
			data: {
				...validatedData,
				runsOutOn: calculateRunsOutOn(
					validatedData.amount,
					validatedData.dailyAmount,
				),
			},
		});
	} catch (error) {
		onRequestError("stock", error);
		throw new Error();
	}
}
