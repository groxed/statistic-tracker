export type StatisticDto = {
	value: number;
	date: Date;
	isCheckpoint?: boolean;
	id: number;
};

export type EventDto = {
	name: string;
	date: Date;
	id: number;
};
