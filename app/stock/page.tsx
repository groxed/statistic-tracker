import { getStock } from "@/lib/actions";
import { StockUI } from "./ui";

export default async function StockPage() {
	const stock = await getStock();

	return <StockUI stock={stock} />;
}
