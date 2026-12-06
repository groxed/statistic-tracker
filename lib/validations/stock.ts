import { z } from "zod";

export const createStockSchema = z.object({
	name: z.string().min(1, "Name is required"),
	amount: z.number(),
	dailyAmount: z.number(),
});
export const updateStockSchema = z.object({
	name: z.string().min(1, "Name is required"),
	amount: z.number(),
	dailyAmount: z.number(),
});

export type CreateStockInput = z.infer<typeof createStockSchema>;
export type UpdateStockInput = z.infer<typeof updateStockSchema>;
