import { NextResponse } from "next/server";
import { classifyCommodity } from "@/lib/classifyCommodity";
import { fetchProductByBarcode } from "@/lib/openFoodFacts";
import { getSeedProduct } from "@/lib/seedProducts";

export async function GET(
	_request: Request,
	{ params }: { params: Promise<{ barcode: string }> },
) {
	const { barcode } = await params;

	try {
		const product =
			(await fetchProductByBarcode(barcode)) ?? getSeedProduct(barcode);

		if (!product) {
			return NextResponse.json(
				{ error: "Product not found in Open Food Facts" },
				{ status: 404 },
			);
		}

		const classification = classifyCommodity(product);

		return NextResponse.json({ product, classification });
	} catch (error) {
		const message = error instanceof Error ? error.message : "Lookup failed";
		return NextResponse.json({ error: message }, { status: 502 });
	}
}
