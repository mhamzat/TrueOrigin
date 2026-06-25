import brandImporters from "@/data/brandImporters.json";
import type { BrandImporterMatch, Confidence } from "./types";

interface BrandImporterSeed {
	brandPatterns: string[];
	brand: string;
	importer: string;
	parentCompany: string;
	notes?: string;
	confidence: Confidence;
}

const seeds = brandImporters as BrandImporterSeed[];

function normalize(text: string): string {
	return text
		.toLowerCase()
		.replace(/[^a-z0-9\s']/g, " ")
		.trim();
}

export function matchBrandToImporter(
	brandsField: string,
): BrandImporterMatch | null {
	if (!brandsField.trim()) return null;

	const normalized = normalize(brandsField);

	for (const seed of seeds) {
		for (const pattern of seed.brandPatterns) {
			if (normalized.includes(normalize(pattern))) {
				return {
					brand: seed.brand,
					importer: seed.importer,
					parentCompany: seed.parentCompany,
					notes: seed.notes,
					confidence: seed.confidence,
				};
			}
		}
	}

	return null;
}
