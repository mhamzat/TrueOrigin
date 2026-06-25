import type { OffProduct } from "./types";

const OFF_BASE = "https://world.openfoodfacts.org";
const USER_AGENT =
	"TrueOrigin/0.1 (provenance-scanner; contact@trueorigin.local)";

const FIELDS = [
	"product_name",
	"brands",
	"categories_tags_en",
	"origins",
	"manufacturing_places",
	"countries",
	"image_front_small_url",
].join(",");

interface OffApiResponse {
	status: number;
	code: string;
	product?: {
		product_name?: string;
		brands?: string;
		categories_tags_en?: string[];
		origins?: string;
		manufacturing_places?: string;
		countries?: string;
		image_front_small_url?: string;
	};
}

export async function fetchProductByBarcode(
	barcode: string,
): Promise<OffProduct | null> {
	const normalized = barcode.replace(/\D/g, "");
	if (!normalized) return null;

	const url = `${OFF_BASE}/api/v2/product/${normalized}?fields=${FIELDS}`;

	const response = await fetch(url, {
		headers: { "User-Agent": USER_AGENT },
		next: { revalidate: 3600 },
	});

	if (response.status === 404) return null;

	if (!response.ok) {
		throw new Error(`Open Food Facts error: ${response.status}`);
	}

	const data: OffApiResponse = await response.json();
	if (data.status !== 1 || !data.product) return null;

	const p = data.product;
	return {
		barcode: data.code,
		productName: p.product_name ?? "Unknown product",
		brands: p.brands ?? "",
		categories: p.categories_tags_en ?? [],
		origins: p.origins ?? "",
		manufacturingPlaces: p.manufacturing_places ?? "",
		countries: p.countries ?? "",
		imageUrl: p.image_front_small_url,
	};
}
