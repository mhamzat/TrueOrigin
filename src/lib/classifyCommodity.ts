import { HS_COMMODITIES } from "./hsCodes";
import type { CommodityClassification, Confidence, OffProduct } from "./types";

function normalize(text: string): string {
	return text
		.toLowerCase()
		.replace(/[^a-z0-9\s-]/g, " ")
		.trim();
}

export function classifyCommodity(
	product: OffProduct,
): CommodityClassification {
	const searchText = normalize(
		[product.productName, product.brands, ...product.categories].join(" "),
	);
	const categoryText = product.categories.map((c) => normalize(c)).join(" ");

	let bestScore = 0;
	let bestMatch: CommodityClassification = {
		commodity: "unknown",
		hsCode: null,
		confidence: "low",
		matchedKeywords: [],
	};

	for (const def of HS_COMMODITIES) {
		const matchedKeywords: string[] = [];
		let score = 0;

		for (const tag of def.categoryTags) {
			if (categoryText.includes(tag)) {
				score += 3;
				matchedKeywords.push(`category:${tag}`);
			}
		}

		for (const keyword of def.keywords) {
			if (searchText.includes(keyword)) {
				score += keyword.includes(" ") ? 2 : 1;
				matchedKeywords.push(keyword);
			}
		}

		if (score > bestScore) {
			bestScore = score;
			const confidence: Confidence =
				score >= 4 ? "high" : score >= 2 ? "medium" : "low";
			bestMatch = {
				commodity: def.commodity,
				hsCode: def.hsCode,
				confidence,
				matchedKeywords,
			};
		}
	}

	if (bestScore === 0) {
		return {
			commodity: "unknown",
			hsCode: null,
			confidence: "low",
			matchedKeywords: [],
		};
	}

	return bestMatch;
}
