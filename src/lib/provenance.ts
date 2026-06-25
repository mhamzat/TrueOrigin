import type { Confidence, ProvenanceResult } from "./types";
import { getDemoShipments, searchBillOfLading } from "./billOfLading";
import { matchBrandToImporter } from "./brandImporter";
import { classifyCommodity } from "./classifyCommodity";
import { fetchProductByBarcode } from "./openFoodFacts";
import { getSeedProduct } from "./seedProducts";
import { fetchTradeAggregate } from "./statCan";

const DISCLAIMER =
	"Based on public trade records and aggregate import data — not verified for this specific package or batch.";

export async function buildProvenanceResult(
	barcode: string,
): Promise<ProvenanceResult | null> {
	const product =
		(await fetchProductByBarcode(barcode)) ?? getSeedProduct(barcode);
	if (!product) return null;

	const classification = classifyCommodity(product);
	const brandMatch = matchBrandToImporter(product.brands);

	let tradeData = null;
	if (classification.hsCode) {
		tradeData = await fetchTradeAggregate(classification.hsCode);
	}

	let shipments: ProvenanceResult["shipments"] = [];
	if (brandMatch && classification.commodity !== "unknown") {
		const keyword =
			classification.commodity === "olive_oil"
				? "olive"
				: classification.commodity;
		shipments = await searchBillOfLading(brandMatch.importer, keyword);

		if (shipments.length === 0) {
			shipments = getDemoShipments(
				brandMatch.importer,
				classification.commodity,
			);
		}
	}

	const verdict = computeVerdict(
		classification.confidence,
		brandMatch,
		shipments,
	);

	return {
		product,
		classification,
		tradeData,
		brandMatch,
		shipments,
		verdict,
		disclaimer: DISCLAIMER,
	};
}

function computeVerdict(
	classificationConfidence: Confidence,
	brandMatch: ProvenanceResult["brandMatch"],
	shipments: ProvenanceResult["shipments"],
): Confidence {
	if (classificationConfidence === "low") return "low";
	if (shipments.length > 0 && brandMatch) return "high";
	if (brandMatch) return "medium";
	return "medium";
}
