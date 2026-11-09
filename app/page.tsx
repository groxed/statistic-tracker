
import { Header } from "../components/layout/header";
import { MainContent } from "./components/main-content";
import type { StatEntry } from "./types";
import { createBulk, getAll } from "@/lib/actions";

export default async function App() {
	const {statistics, events} = await getAll();

	// const addEntry = (newEntryData: Omit<StatEntry, "id">) => {
	// 	const id = `entry-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
	// 	const newEntry: StatEntry = { id, ...newEntryData };

	// 	// Check if entry on this date already exists
	// 	const duplicate = entries.find((e) => e.date === newEntryData.date);
	// 	let updated: StatEntry[];

	// 	if (duplicate) {
	// 		// If same date exists, merge/replace it to maintain neat daily logs
	// 		updated = entries.map((e) =>
	// 			e.date === newEntryData.date
	// 				? {
	// 						...e,
	// 						value: newEntryData.value,
	// 						isCheckpoint: newEntryData.isCheckpoint,
	// 					}
	// 				: e,
	// 		);
	// 		showNotification(
	// 			`Updated existing entry for date ${formatDateLabel(newEntryData.date)} with new value.`,
	// 			"success",
	// 		);
	// 	} else {
	// 		updated = [...entries, newEntry];
	// 		showNotification("Successfully added new statistic record!", "success");
	// 	}

	// 	updateEntriesState(updated);
	// };

	// const updateEntry = (id: string, updatedFields: Omit<StatEntry, "id">) => {
	// 	const updated = entries.map((entry) => {
	// 		if (entry.id === id) {
	// 			return { ...entry, ...updatedFields };
	// 		}
	// 		return entry;
	// 	});
	// 	updateEntriesState(updated);
	// 	showNotification("Record updated successfully!", "success");
	// };

	// const deleteEntry = (id: string) => {
	// 	const updated = entries.filter((entry) => entry.id !== id);
	// 	updateEntriesState(updated);
	// 	showNotification("Record deleted successfully.", "success");
	// };

	const entries: StatEntry[] = statistics
		.map((entry): StatEntry  => ({
			id: entry.id.toString(),
			date: entry.date.toISOString(),
			value: entry.value,
			isEvent: false,
			isCheckpoint: entry.is_checkpoint,
		}))
		.concat(
			events.map((entry): StatEntry => ({
				id: entry.id.toString(),
				date: entry.date.toISOString(),
				value: null,
				isEvent: true,
				eventName: entry.name,
				isCheckpoint: false,
			})),
		);

	return (
		<div
			className="min-h-screen bg-[#09090b] text-[#fafafa] flex flex-col font-sans select-none"
			id="applet-viewport"
		>
			{/* {notification.type && <ToastNotification notification={notification} />} */}

			<Header
				updateEntries={createBulk}
				entries={entries}
			/>

		<MainContent entries={entries}/>
		</div>
	);
}
