export const calculateRunsOutOn = (amount: number, dailyAmount: number) => {
	const daysToUse = Math.ceil(amount / dailyAmount);

	const runsOutOn = new Date();
	runsOutOn.setDate(runsOutOn.getDate() + daysToUse);

	return runsOutOn;
};
