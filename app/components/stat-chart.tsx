"use client";

import { Activity } from "lucide-react";
import { useState } from "react";
import { Container } from "../../components/ui/container";
import type { StatEntry, TimeRange } from "../types";
import {
	getCustomFilteredEntries,
	getFilteredEntries,
	getSortedEntries,
	getValuesStats,
} from "./helpers";
import { StatChartRendered } from "./stat-chart-rendered";

interface StatChartProps {
	entries: StatEntry[];
}

export default function StatChart({ entries }: StatChartProps) {
	const [timeRange, setTimeRange] = useState<TimeRange>("all");
	const [customStartDate, setCustomStartDate] = useState("");
	const [customEndDate, setCustomEndDate] = useState("");

	if (entries.length === 0) {
		return (
			<div
				className="flex flex-col items-center justify-center h-64 border border-dashed border-zinc-800 rounded-xl bg-zinc-950/40 text-zinc-500"
				id="chart-empty-state"
			>
				<Activity className="w-10 h-10 mb-3 text-zinc-700 animate-pulse" />
				<p className="text-sm font-medium">
					No statistic entries recorded yet.
				</p>
				<p className="text-xs text-zinc-600 mt-1">
					Add an entry above to start charting trends.
				</p>
			</div>
		);
	}

	const sorted = getSortedEntries(
		timeRange === "all"
			? entries
			: timeRange === "custom"
				? getCustomFilteredEntries(entries, customStartDate, customEndDate)
				: getFilteredEntries(entries, timeRange),
	);
	const {
		min: minVal,
		max: maxVal,
		avg: avgVal,
		latest: latestVal,
	} = getValuesStats(
		sorted.map((e) => e.value).filter((v) => v !== null && v !== undefined),
	);

	const ranges: { key: TimeRange; label: string }[] = [
		{ key: "all", label: "All Time" },
		{ key: "1m", label: "1 Month" },
		{ key: "3m", label: "3 Months" },
		{ key: "6m", label: "6 Months" },
		{ key: "1y", label: "1 Year" },
		{ key: "custom", label: "Custom" },
	];

	return (
		<div className="w-full flex flex-col gap-4" id="stats-dashboard-panel">
			{/* Metrics Bar */}
			<div
				className="grid grid-cols-2 md:grid-cols-4 gap-3"
				id="stats-metrics-grid"
			>
				<Container>
					<div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#71717a]">
						<span>Latest Statistic</span>
					</div>
					<div className="flex items-baseline justify-between mt-1">
						<span className="text-xl font-bold text-[#fafafa] font-mono tracking-tight">
							{latestVal || "—"}
						</span>
					</div>
				</Container>

				<Container>
					<div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#71717a]">
						<span>Range Average</span>
					</div>
					<span className="text-xl font-bold text-[#fafafa] font-mono tracking-tight mt-1">
						{sorted.length ? avgVal.toFixed(1) : "—"}
					</span>
				</Container>

				<Container>
					<div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#71717a]">
						<span>Highest (Max)</span>
					</div>
					<span className="text-xl font-bold text-[#fafafa] font-mono tracking-tight mt-1">
						{sorted.length ? maxVal : "—"}
					</span>
				</Container>

				<Container>
					<div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#71717a]">
						<span>Lowest (Min)</span>
					</div>
					<span className="text-xl font-bold text-[#fafafa] font-mono tracking-tight mt-1">
						{sorted.length ? minVal : "—"}
					</span>
				</Container>
			</div>

			<div
				className="relative bg-[#09090b] border border-[#27272a] rounded p-4 flex flex-col gap-4"
				id="main-chart-card"
			>
				<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
					<div className="flex flex-col gap-0.5">
						<h3 className="text-xs font-bold uppercase tracking-widest text-[#71717a] flex items-center gap-2">
							<span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
							Visual Trend Analysis
						</h3>
						<p className="text-[11px] text-[#52525b]">
							Tracking values over time based on entries
						</p>
					</div>

					<div className="flex flex-col sm:items-end gap-2">
						<div
							className="flex bg-[#18181b] p-0.5 rounded border border-[#27272a] self-start sm:self-auto"
							id="chart-time-selectors"
						>
							{ranges.map((r) => (
								<button
									type="button"
									key={r.key}
									onClick={() => setTimeRange(r.key)}
									className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded transition-all ${
										timeRange === r.key
											? "bg-blue-600 text-white shadow-sm"
											: "text-[#71717a] hover:text-[#fafafa]"
									}`}
									id={`time-btn-${r.key}`}
								>
									{r.label}
								</button>
							))}
						</div>

						{timeRange === "custom" && (
							<div
								className="flex flex-wrap items-center gap-2 mt-1 animate-fadeIn"
								id="custom-date-inputs"
							>
								<div className="flex items-center gap-1.5">
									<span className="text-[9px] font-bold uppercase tracking-wider text-[#71717a]">
										Start:
									</span>
									<input
										type="date"
										value={customStartDate}
										onChange={(e) => setCustomStartDate(e.target.value)}
										className="bg-[#18181b] border border-[#27272a] text-[#fafafa] font-mono text-[10px] px-2 py-1 rounded focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/20"
									/>
								</div>
								<div className="flex items-center gap-1.5">
									<span className="text-[9px] font-bold uppercase tracking-wider text-[#71717a]">
										End:
									</span>
									<input
										type="date"
										value={customEndDate}
										onChange={(e) => setCustomEndDate(e.target.value)}
										className="bg-[#18181b] border border-[#27272a] text-[#fafafa] font-mono text-[10px] px-2 py-1 rounded focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/20"
									/>
								</div>
								{(customStartDate || customEndDate) && (
									<button
										type="button"
										onClick={() => {
											setCustomStartDate("");
											setCustomEndDate("");
										}}
										className="text-[9px] font-bold uppercase tracking-wider text-rose-400 hover:text-rose-300 px-1 ml-1"
										title="Clear Dates"
									>
										Clear
									</button>
								)}
							</div>
						)}
					</div>
				</div>

				<StatChartRendered
					sortedEntries={sorted}
					resetTimeRange={() => setTimeRange("all")}
				/>
			</div>
		</div>
	);
}
