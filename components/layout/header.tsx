"use client";

import { useState } from "react";
import { FileExtensionSelect } from "../../app/components/file-extension-select";
import { FileExtension } from "../../app/constants";
import type { NotificationType } from "../../app/hooks";
import type { StatEntry } from "../../app/types";
import { exportToCSV, parseCSV } from "../../app/utils/csv";
import { exportToXLSX, parseXLSX } from "../../app/utils/excel";
import { ImportExport } from "../ui/import-export";

type HeaderProps = {
	showNotification?: (message: string, type: NotificationType) => void;
	updateEntries: (newEntries: StatEntry[]) => void;
	entries: StatEntry[];
};

export const Header = ({
	entries,
	showNotification,
	updateEntries,
}: HeaderProps) => {
	const [fileExtension, setFileExtension] = useState<FileExtension>(
		FileExtension.XLSX,
	);

	const importEntries = async (buffer: ArrayBuffer | string) => {
		const parsedResult = await (fileExtension === FileExtension.CSV
			? parseCSV(buffer as string)
			: parseXLSX(buffer as ArrayBuffer));
		console.log(parsedResult);
		return parsedResult;
	};

	const exportEntries = () => {
		if (entries.length === 0 ) {
			showNotification?.("No data available to export.", "error");
			return;
		}

		const exportFn =
			fileExtension === FileExtension.CSV ? exportToCSV : exportToXLSX;


		exportFn(entries, "timeseries_statistics");
		showNotification?.("Entries exported successfully!", "success");
	};

	return (
		<header className="border-b border-[#27272a] bg-[#09090b] sticky top-0 z-30 px-6 py-4">
			<div className="max-w-4xl mx-auto flex sm:items-center gap-4">
				<FileExtensionSelect
					fileExtension={fileExtension}
					onFileExtensionSelect={setFileExtension}
				/>
				<ImportExport
					importFunc={importEntries}
					fileExtension={fileExtension}
					onExport={exportEntries}
					onError={(message) => showNotification?.(message, "error")}
					onSuccess={(message) => showNotification?.(message, "success")}
					onImport={updateEntries}
				/>
			</div>
		</header>
	);
};
