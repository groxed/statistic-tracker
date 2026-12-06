import { z } from "zod";

export const createEventSchema = z.object({
	date: z.date(),
	name: z.string().min(1, "Name is required"),
});
export const updateEventSchema = z.object({
	date: z.date(),
	name: z.string().min(1, "Name is required"),
});

export type CreateEventInput = z.infer<typeof createEventSchema>;
export type UpdateEventInput = z.infer<typeof updateEventSchema>;
