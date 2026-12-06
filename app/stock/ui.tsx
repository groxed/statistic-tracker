"use client";

import type { stock } from "@prisma/client";
import type { SubmitEvent } from "react";
import { createStockItem } from "@/lib/actions";
import { deleteStock } from "@/lib/actions/delete";

type StockUIProps = {
	stock: stock[];
};

export const StockUI = ({ stock }: StockUIProps) => {
	const onAdd = (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();

		const formData = new FormData(e.target as HTMLFormElement);
		const stockName = formData.get("stockName") as string;
		const amount = formData.get("amount") as string;
		const dailyAmount = formData.get("dailyUsage") as string;

		createStockItem({
			name: stockName,
			amount: +amount,
			dailyAmount: +dailyAmount,
		});
	};

	const onRemove = (id: bigint) => {
		deleteStock(id);
	};

	return (
		<div className="flex flex-col gap-15 p-10">
			<div className="flex flex-col gap-4">
				<h1 className="text-2xl">Add stock</h1>
				<form onSubmit={onAdd} className="flex flex-col md:flex-row gap-4">
					<label htmlFor="stockName">Name</label>
					<input
						id="stockName"
						name="stockName"
						className="w-full border border-gray-300 rounded-md p-2"
						type="text"
						placeholder="Name"
					/>
					<label htmlFor="amount">Amount (available)</label>
					<input
						id="amount"
						name="amount"
						className="w-full border border-gray-300 rounded-md p-2"
						type="number"
						placeholder="Amount"
						step="0.25"
					/>
					<label htmlFor="dailyUsage">Daily Usage</label>
					<input
						id="dailyUsage"
						name="dailyUsage"
						className="w-full border border-gray-300 rounded-md p-2"
						type="number"
						step="0.25"
					/>
					<button
						className="w-full border border-gray-300 rounded-md p-2"
						type="submit"
					>
						Add
					</button>
				</form>
			</div>
			<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
				{stock.map((item) => (
					<div
						key={item.name}
						className="border border-gray-300 rounded-md p-4 gap-5"
					>
						<div className="flex justify-between">
							<h1 className="text-2xl font-bold">{item.name}</h1>
							<button
								type="button"
								onClick={() => onRemove(item.id)}
								className="text-red-500"
							>
								Remove
							</button>
						</div>

						<div key={item.name} className="flex-1">
							<div className="flex justify-between">
								<h1 className="text-2xl font-bold">In stock: {item.amount}</h1>
							</div>

							<p suppressHydrationWarning>
								Runs out on {item.runsOutOn.toLocaleDateString()} (
								{item.dailyAmount} per day)
							</p>
							<p className="text-gray-500" suppressHydrationWarning>
								Logged on {item.dateOfLog.toLocaleDateString()}
							</p>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};
