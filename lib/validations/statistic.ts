import { z } from "zod";

export const createStatisticSchema = z.object({
	date: z.date(),
	value: z.number(),
	is_checkpoint: z.boolean().default(false),
});
export const updateStatisticSchema = z.object({
	date: z.date(),
	value: z.number(),
	is_checkpoint: z.boolean().default(false),
});

export type CreateStatisticInput = z.infer<typeof createStatisticSchema>;
export type UpdateStatisticInput = z.infer<typeof updateStatisticSchema>;
