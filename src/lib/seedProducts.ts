import torontoDatesSeed from "@/data/torontoDatesSeed.json";
import type { OffProduct } from "./types";

interface SeedEntry {
	barcode: string;
	name: string;
	brand: string;
	store: string;
	notes: string;
	fallbackProduct?: {
		productName: string;
		brands: string;
		categories: string[];
		origins: string;
		manufacturingPlaces: string;
		countries: string;
		imageUrl?: string;
	};
}

const seeds = torontoDatesSeed as SeedEntry[];

export function getSeedProduct(barcode: string): OffProduct | null {
	const normalized = barcode.replace(/\D/g, "");
	const entry = seeds.find((s) => s.barcode.replace(/\D/g, "") === normalized);
	if (!entry?.fallbackProduct) return null;

	const fp = entry.fallbackProduct;
	return {
		barcode: normalized,
		productName: fp.productName,
		brands: fp.brands,
		categories: fp.categories,
		origins: fp.origins,
		manufacturingPlaces: fp.manufacturingPlaces,
		countries: fp.countries,
		imageUrl: fp.imageUrl,
	};
}

export function getAllSeedEntries(): SeedEntry[] {
	return seeds;
}
