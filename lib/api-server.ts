export const onRequestError = (entityName: string, error: unknown) => {
	console.error(`Failed to process ${entityName}:`, error);
	throw new Error(`Failed to process ${entityName}: ${error}`);
};
