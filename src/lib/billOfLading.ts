import type { ShipmentRecord } from "./types";

const APIFY_ACTOR = "fortuitous_pirate~bill-of-lading-scraper";
const APIFY_BASE = "https://api.apify.com/v2";

const memoryCache = new Map<
	string,
	{ data: ShipmentRecord[]; expiresAt: number }
>();
const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

interface ApifyRunResponse {
	data?: {
		defaultDatasetId?: string;
	};
}

interface ApifyDatasetItem {
	shipper?: string;
	consignee?: string;
	cargoDescription?: string;
	cargo?: string;
	originPort?: string;
	destinationPort?: string;
	arrivalDate?: string;
	date?: string;
	shipperCountry?: string;
	country?: string;
}

export async function searchBillOfLading(
	importer: string,
	commodityKeyword: string,
	maxItems = 10,
): Promise<ShipmentRecord[]> {
	const cacheKey = `${importer}:${commodityKeyword}`.toLowerCase();
	const cached = memoryCache.get(cacheKey);
	if (cached && cached.expiresAt > Date.now()) {
		return cached.data;
	}

	const token = process.env.APIFY_API_TOKEN;
	if (!token) return [];

	try {
		const runResponse = await fetch(
			`${APIFY_BASE}/acts/${APIFY_ACTOR}/runs?token=${token}`,
			{
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					searchType: "consignee",
					searchQuery: importer,
					maxItems,
				}),
			},
		);

		if (!runResponse.ok) return [];

		const run: ApifyRunResponse = await runResponse.json();
		const datasetId = run.data?.defaultDatasetId;
		if (!datasetId) return [];

		await waitForDataset(token, datasetId);

		const dataResponse = await fetch(
			`${APIFY_BASE}/datasets/${datasetId}/items?token=${token}&limit=${maxItems}`,
		);

		if (!dataResponse.ok) return [];

		const items: ApifyDatasetItem[] = await dataResponse.json();
		const keyword = commodityKeyword.toLowerCase();

		const shipments: ShipmentRecord[] = items
			.filter((item) => {
				const cargo = (item.cargoDescription ?? item.cargo ?? "").toLowerCase();
				return cargo.includes(keyword) || keyword === "dates";
			})
			.map((item) => ({
				shipper: item.shipper ?? "Unknown shipper",
				consignee: item.consignee ?? importer,
				cargoDescription: item.cargoDescription ?? item.cargo ?? "",
				originPort: item.originPort,
				destinationPort: item.destinationPort,
				arrivalDate: item.arrivalDate ?? item.date,
				country: item.shipperCountry ?? item.country,
			}));

		memoryCache.set(cacheKey, {
			data: shipments,
			expiresAt: Date.now() + CACHE_TTL_MS,
		});

		return shipments;
	} catch {
		return [];
	}
}

async function waitForDataset(
	token: string,
	datasetId: string,
	maxAttempts = 12,
): Promise<void> {
	for (let i = 0; i < maxAttempts; i++) {
		const res = await fetch(
			`${APIFY_BASE}/datasets/${datasetId}?token=${token}`,
		);
		if (res.ok) {
			const meta = await res.json();
			if (meta?.data?.itemCount > 0) return;
		}
		await new Promise((r) => setTimeout(r, 2500));
	}
}

/** Seed shipment data for demo when Apify token is not configured */
export function getDemoShipments(
	importer: string,
	commodity: string,
): ShipmentRecord[] {
	if (commodity !== "dates") return [];

	const lower = importer.toLowerCase();
	if (lower.includes("loblaw")) {
		return [
			{
				shipper: "STIC Tunisie",
				consignee: "Loblaw Companies Limited",
				cargoDescription: "DRIED DATES MEDJOOL",
				originPort: "Tunis, Tunisia",
				destinationPort: "Montreal, QC",
				arrivalDate: "2024-11-14",
				country: "Tunisia",
			},
			{
				shipper: "Algerian Date Exporters Co.",
				consignee: "Loblaw Companies Limited",
				cargoDescription: "DEGLET NOOR DATES",
				originPort: "Algiers, Algeria",
				destinationPort: "Halifax, NS",
				arrivalDate: "2024-09-22",
				country: "Algeria",
			},
		];
	}

	if (lower.includes("metro")) {
		return [
			{
				shipper: "Iran Date Growers Union",
				consignee: "Metro Inc.",
				cargoDescription: "PITTED DATES",
				originPort: "Bandar Abbas, Iran",
				destinationPort: "Vancouver, BC",
				arrivalDate: "2024-10-03",
				country: "Iran",
			},
		];
	}

	return [];
}
