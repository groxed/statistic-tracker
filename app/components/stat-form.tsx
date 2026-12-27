"use client";

import { type SubmitEvent, useState } from "react";
import { InputLegacy } from "@/components/ui/input-legacy";
import { Checkbox } from "../../components/ui/checkbox";
import { Form } from "../../components/ui/form";
import type { StatEntry } from "../types";

interface StatFormProps {
	onSubmit: (entry: Omit<StatEntry, "id">) => Promise<void>;
}

export default function StatForm({ onSubmit }: StatFormProps) {
	const [error, setError] = useState("");
	const [isEvent, setIsEvent] = useState(false);

	const clearError = () => {
		setError("");
	};

	const handleSubmit = (e: SubmitEvent) => {
		e.preventDefault();
		clearError();

		const formData = new FormData(e.target);

		const date = String(formData.get("date")) || null;
		if (!date) {
			setError("Please select a valid date.");
			return;
		}

		const eventName = String(formData.get("eventName")).trim();
		const value = Number(formData.get("statValue")) || null;
		const isEvent = !!formData.get("isEvent");
		const isCheckpoint = !!formData.get("isCheckpoint");

		if (isEvent) {
			if (!eventName) {
				setError("Please enter a milestone/event name.");
				return;
			}
		} else {
			if (!value) {
				setError("Please enter a statistic value.");
				return;
			}
			if (Number.isNaN(value)) {
				setError("Statistic value must be a valid number.");
				return;
			}
		}

		onSubmit({
			date,
			value,
			isCheckpoint,
			isEvent,
			eventName,
		});
	};

	return (
		<Form
			headerTitle="Log New Entry"
			submitButtonText="Add Entry"
			onSubmit={handleSubmit}
			id="add-entry-form"
			error={error}
		>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				<InputLegacy
					name="date"
					label="Date"
					id="input-date"
					type="date"
					className="w-full bg-[#18181b] text-[#fafafa] text-sm font-mono px-3 py-2 rounded border border-[#27272a] focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/20 transition-all cursor-pointer"
					required
				/>

				{!isEvent ? (
					<InputLegacy
						id="input-value"
						type="number"
						step="any"
						name="statValue"
						placeholder="e.g. 450"
						required
						label="Value"
					/>
				) : (
					<InputLegacy
						id="input-event-name"
						label="Event / Milestone Name"
						type="text"
						name="eventName"
						placeholder="e.g. Started new training schedule"
						required
					/>
				)}
			</div>

			<div
				className="flex flex-col sm:flex-row sm:items-center gap-4 py-1"
				id="form-toggles-container"
			>
				<Checkbox
					name="isEvent"
					id="input-is-event"
					checked={isEvent}
					onChange={(e) => setIsEvent(e.target.checked)}
					label="Mark as event"
				/>

				{!isEvent && (
					<Checkbox
						name="isCheckpoint"
						id="input-is-checkpoint"
						label="Mark as a checkpoint"
					/>
				)}
			</div>
		</Form>
	);
}
