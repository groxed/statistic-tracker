"use server";
import { revalidatePath } from "next/cache";
import { onRequestError } from "@/lib/api-server";
import { prisma } from "@/lib/prisma";

export async function deleteEvent(id: number) {
	try {
		await prisma.events.delete({
			where: { id },
		});
		revalidatePath("/");
	} catch (error) {
		onRequestError("event", error);
	}
}

export async function deleteStatistic(id: number) {
	try {
		await prisma.statistics.delete({
			where: { id },
		});
		revalidatePath("/");
	} catch (error) {
		onRequestError("statistic", error);
	}
}

export async function deleteStock(id: bigint) {
	try {
		await prisma.stock.delete({
			where: { id },
		});
		revalidatePath("/stock");
	} catch (error) {
		onRequestError("stock", error);
	}
}
