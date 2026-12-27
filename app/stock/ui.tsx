"use client";

import type { stock } from "@prisma/client";
import { startTransition, useActionState, useOptimistic, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { createStockItem, updateStock } from "@/lib/actions";
import { deleteStock } from "@/lib/actions/delete";
import { StockCard } from "./card";

type StockUIProps = {
	stock: stock[];
};

type ActionState = {
	error: string | null;
	success: boolean;
};

export const StockUI = ({ stock }: StockUIProps) => {
	const [state, submitAction, isPending] = useActionState(onAdd, {
		error: null,
		success: true,
	});

	const [optimisticStock, addOptimisticStock] = useOptimistic(
		stock.map((x) => ({ ...x, pending: false })),
		(current, newItem: stock) => [{ ...newItem, pending: true }, ...current],
	);

	const formRef = useRef<HTMLFormElement>(null);

	async function onAdd(_prevState: ActionState, formData: FormData) {
		const stockName = formData.get("stockName")?.toString().trim();
		const amount = formData.get("amount");
		const dailyAmount = formData.get("dailyUsage");

		if (!stockName || !amount || !dailyAmount) {
			return { success: false, error: "Missing required fields" };
		}

		formRef.current?.reset();

		const stockItem = {
			name: stockName,
			amount: +amount,
			dailyAmount: +dailyAmount,
		};

		addOptimisticStock({
			...stockItem,
			runsOutOn: new Date(),
			dateOfLog: new Date(),
			id: BigInt(-1),
		});

		try {
			await createStockItem(stockItem);
		} catch (e: any) {
			return { success: false, error: e.message };
		}

		return { success: true, error: null };
	}

	const onUpdate = async (updatedItem: stock) =>
		updateStock(updatedItem.id, updatedItem);

	return (
		<div className="flex flex-col gap-15 p-10">
			<div className="flex flex-col gap-4">
				<h1 className="text-2xl">Add stock</h1>
				<form
					onSubmit={(e) => {
						e.preventDefault();
						startTransition(() => submitAction(new FormData(e.target)));
					}}
					className="flex flex-col md:flex-row gap-4"
					ref={formRef}
				>
					<div className="flex flex-col gap-4">
						<div className="flex flex-col md:flex-row gap-4">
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
						</div>
						{state.error && <span className="text-red-500">{state.error}</span>}
					</div>
					<Button type="submit" disabled={isPending} size="lg">
						{isPending && <Spinner data-icon="inline-start" />}
						Add
					</Button>
				</form>
			</div>
			<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
				{optimisticStock.map((item) => (
					<StockCard
						item={item}
						key={item.name}
						onRemove={() => deleteStock(item.id)}
						onUpdate={onUpdate}
					/>
				))}
			</div>
		</div>
	);
};
