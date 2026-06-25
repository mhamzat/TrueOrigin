import { NextResponse } from "next/server";
import { buildProvenanceResult } from "@/lib/provenance";

export async function GET(
	_request: Request,
	{ params }: { params: Promise<{ barcode: string }> },
) {
	const { barcode } = await params;

	try {
		const result = await buildProvenanceResult(barcode);

		if (!result) {
			return NextResponse.json(
				{ error: "Product not found in Open Food Facts" },
				{ status: 404 },
			);
		}

		return NextResponse.json(result);
	} catch (error) {
		const message = error instanceof Error ? error.message : "Lookup failed";
		return NextResponse.json({ error: message }, { status: 502 });
	}
}
