"use client";

import type { StatEntry } from "../types";
import StatAccordion from "./stat-accordion";
import StatChart from "./stat-chart";
import StatForm from "./stat-form";
import WeeksCalculatorForm from "./weeks-calculator-form";

type MainContentProps = {
	entries: StatEntry[];
	deleteEvent: (id: number) => void;
	deleteStatistic: (id: number) => void;
};

export function MainContent({
	entries,
	deleteEvent,
	deleteStatistic,
}: MainContentProps) {
	return (
		<main
			className="flex-1 px-6 py-6 max-w-4xl mx-auto w-full flex flex-col gap-6"
			id="applet-main-body"
		>
			<section id="form-section">
				<StatForm onSubmit={() => {}} />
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
					onUpdateEntry={() => {}}
					onDeleteEntry={(type, id) =>
						type === "event" ? deleteEvent(id) : deleteStatistic(id)
					}
				/>
			</section>
		</main>
	);
}
