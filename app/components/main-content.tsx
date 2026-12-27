import { createEvent, createStatistic } from "@/lib/actions";
import { deleteEvent, deleteStatistic } from "@/lib/actions/delete";
import type { CreateEventInput, CreateStatisticInput } from "@/lib/validations";
import type { StatEntry } from "../types";
import StatAccordion from "./stat-accordion";
import StatChart from "./stat-chart";
import StatForm from "./stat-form";
import WeeksCalculatorForm from "./weeks-calculator-form";

type MainContentProps = {
	entries: StatEntry[];
};

const mapEntryToEvent = (entry: Omit<StatEntry, "id">): CreateEventInput => {
	console.log({ date: new Date(entry.date), name: entry.eventName });
	return { date: new Date(entry.date), name: entry.eventName ?? "" };
};
const mapEntryToStatistic = (
	entry: Omit<StatEntry, "id">,
): CreateStatisticInput => {
	return {
		date: new Date(entry.date),
		value: entry.value ?? 0,
		is_checkpoint: !!entry.isCheckpoint,
	};
};

export function MainContent({ entries }: MainContentProps) {
	async function submitForm(entry: Omit<StatEntry, "id">) {
		"use server";
		entry.isEvent
			? createEvent(mapEntryToEvent(entry))
			: createStatistic(mapEntryToStatistic(entry));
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
					onUpdateEntry={async () => {
						"use server";
					}}
					onDeleteEntry={deleteEntry}
				/>
			</section>
		</main>
	);
}
