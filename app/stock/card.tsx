"use client";

import type { stock } from "@prisma/client";
import { Check, Minus, Pencil, Plus, Trash2, X } from "lucide-react";
import { startTransition, useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

type StockCardProps = {
	item: stock & { pending: boolean };
	onRemove: () => void;
	onUpdate: (updated: stock) => Promise<void>;
};

export const StockCard = ({ item, onRemove, onUpdate }: StockCardProps) => {
	const [isEditMode, setIsEditMode] = useState(false);
	const [inStockAmt, setInStockAmt] = useState(item.amount);

	const startEditingItem = () => {
		setInStockAmt(item.amount);
		setIsEditMode(true);
	};
	const dismissChanges = () => {
		setIsEditMode(false);
	};
	const confirmChanges = async () => {
		await onUpdate({ ...item, amount: inStockAmt });
		setIsEditMode(false);
	};

	const [_, onConfirmChanges, isUpdatePending] = useActionState(
		confirmChanges,
		null,
	);

	return (
		<div
			className={`border border-gray-300 rounded-md p-4 gap-5 ${!item.pending ? "" : "opacity-50"}`}
		>
			<div className="flex justify-between mb-4">
				<h1 className="text-2xl font-bold">{item.name}</h1>
				{!item.pending && (
					<span className="flex gap-3">
						{isEditMode ? (
							<>
								<Button
									variant="default"
									onClick={() => startTransition(onConfirmChanges)}
									disabled={isUpdatePending}
								>
									{isUpdatePending ? <Spinner /> : <Check />}
								</Button>
								<Button
									variant="destructive"
									onClick={dismissChanges}
									className="text-red-500"
									disabled={isUpdatePending}
								>
									<X data-icon="inline-start" />
								</Button>
							</>
						) : (
							<>
								<Button onClick={startEditingItem}>
									<Pencil />
								</Button>
								<Button
									variant="destructive"
									onClick={onRemove}
									className="text-red-500"
								>
									<Trash2 data-icon="inline-start" />
								</Button>
							</>
						)}
					</span>
				)}
			</div>

			<div key={item.name} className="flex-1">
				<div
					className={`flex gap-1 text-2xl font-bold ${isEditMode ? "flex-col" : ""}`}
				>
					<h1>In stock:</h1>
					{isEditMode ? (
						<div className="flex gap-1">
							<Button onClick={() => setInStockAmt((x) => x - 1)}>
								<Minus />
							</Button>
							<Input
								type="number"
								step="0.25"
								value={inStockAmt}
								onChange={(e) => setInStockAmt(+e.target.value)}
							/>
							<Button onClick={() => setInStockAmt((x) => x + 1)}>
								<Plus />
							</Button>
						</div>
					) : (
						<span>{item.amount}</span>
					)}
				</div>
				<p suppressHydrationWarning>
					Runs out on {item.runsOutOn.toLocaleDateString()} ({item.dailyAmount}{" "}
					per day)
				</p>
				<p className="text-gray-500" suppressHydrationWarning>
					Logged on {item.dateOfLog.toLocaleDateString()}
				</p>
			</div>
		</div>
	);
};
