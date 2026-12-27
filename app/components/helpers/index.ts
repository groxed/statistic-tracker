interface Entry {
	date: string;
}

export const getFilteredEntries = <T extends Entry>(
	entries: T[],
	timeRange: "1m" | "3m" | "6m" | "1y",
) => {
	if (entries.length === 0) return [];

	const anchorDate = new Date();

	return entries.filter((entry) => {
		const entryDate = new Date(entry.date);
		const diffTime = anchorDate.getTime() - entryDate.getTime();
		const diffDays = diffTime / (1000 * 60 * 60 * 24);

		if (timeRange === "1m") return diffDays <= 30;
		if (timeRange === "3m") return diffDays <= 90;
		if (timeRange === "6m") return diffDays <= 180;
		if (timeRange === "1y") return diffDays <= 365;
		return true;
	});
};

export const getCustomFilteredEntries = <T extends Entry>(
	entries: T[],
	startDate: string,
	endDate: string,
) => {
	return entries.filter((entry) => {
		if (startDate && entry.date < startDate) return false;
		if (endDate && entry.date > endDate) return false;
		return true;
	});
};

export const getSortedEntries = <T extends Entry>(entries: T[]) => {
	return entries.sort((a, b) => (new Date(a.date) > new Date(b.date) ? 1 : -1));
};

type ValueStats = {
	min: number;
	max: number;
	avg: number;
	latest: number;
};
export const getValuesStats = (values: number[]): ValueStats => {
	const max = values.length ? Math.max(...values) : 0;
	const min = values.length ? Math.min(...values) : 0;
	const avg = values.length
		? values.reduce((sum, v) => sum + v, 0) / values.length
		: 0;
	const latest = values.length ? values.slice(-1)[0] : 0;

	return { min, max, avg, latest };
};

export const getMonthYearKey = (dateStr: string) => {
	const d = new Date(dateStr);
	if (Number.isNaN(d.getTime())) return "Other / Raw Dates";
	return d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
};
export const formatDateLabel = (dateStr: string) => {
	const d = new Date(dateStr);
	if (Number.isNaN(d.getTime())) return dateStr;
	const day = String(d.getDate()).padStart(2, "0");
	const month = String(d.getMonth() + 1).padStart(2, "0");
	const year = d.getFullYear();
	return `${day}.${month}.${year}`;
};
