import { createBulk, getAll } from "@/lib/actions";
import { deleteEvent, deleteStatistic } from "@/lib/actions/delete";
import { Header } from "../components/layout/header";
import { MainContent } from "./components/main-content";

import type { StatEntry } from "./types";

export default async function App() {
	const { statistics, events } = await getAll();

	const entries: StatEntry[] = statistics
		.map(
			(entry): StatEntry => ({
				id: entry.id.toString(),
				date: entry.date.toISOString(),
				value: entry.value,
				isEvent: false,
				isCheckpoint: entry.is_checkpoint,
			}),
		)
		.concat(
			events.map(
				(entry): StatEntry => ({
					id: entry.id.toString(),
					date: entry.date.toISOString(),
					value: null,
					isEvent: true,
					eventName: entry.name,
					isCheckpoint: false,
				}),
			),
		);

	return (
		<div
			className="min-h-screen bg-[#09090b] text-[#fafafa] flex flex-col font-sans select-none"
			id="applet-viewport"
		>
			{/* {notification.type && <ToastNotification notification={notification} />} */}
			<Header updateEntries={createBulk} entries={entries} />
			<MainContent
				entries={entries}
				deleteEvent={deleteEvent}
				deleteStatistic={deleteStatistic}
			/>
		</div>
	);
}
