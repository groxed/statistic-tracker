import {
	createEvent,
	createStatistic,
	updateEvent,
	updateStatistic,
} from "@/lib/actions";
import { deleteEvent, deleteStatistic } from "@/lib/actions/delete";
import type { StatEntry } from "../types";
import StatAccordion from "./stat-accordion";
import StatChart from "./stat-chart";
import StatForm from "./stat-form";
import WeeksCalculatorForm from "./weeks-calculator-form";

type MainContentProps = {
	entries: StatEntry[];
};

export function MainContent({ entries }: MainContentProps) {
	async function submitForm(entry: Omit<StatEntry, "id">) {
		"use server";
		entry.isEvent
			? createEvent({
					date: new Date(entry.date),
					name: entry.eventName ?? "",
				})
			: createStatistic({
					date: new Date(entry.date),
					value: entry.value ?? 0,
					is_checkpoint: !!entry.isCheckpoint,
				});
	}
	async function deleteEntry(type: "event" | "statistic", id: number) {
		"use server";
		type === "event" ? deleteEvent(id) : deleteStatistic(id);
	}

	return (
		<main
			className="flex-1 px-6 py-6 max-w-4xl mx-auto w-full flex flex-col gap-6"
			id="applet-main-body"
		>
			<section id="form-section">
				<StatForm onSubmit={submitForm} />
			</section>

			<section id="chart-section" className="flex flex-col gap-2">
				<StatChart entries={entries} />
			</section>

			<section id="calculator-section">
				<WeeksCalculatorForm />
			</section>

			<section id="accordion-section" className="flex flex-col gap-2">
				<StatAccordion
					entries={entries}
					onUpdateEvent={updateEvent}
					onUpdateStatistic={updateStatistic}
					onDeleteEntry={deleteEntry}
				/>
			</section>
		</main>
	);
}
