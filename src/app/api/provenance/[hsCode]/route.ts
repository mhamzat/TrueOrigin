import { NextResponse } from "next/server";
import { getDemoShipments, searchBillOfLading } from "@/lib/billOfLading";
import { matchBrandToImporter } from "@/lib/brandImporter";
import { getCommodityByHsCode } from "@/lib/hsCodes";
import { fetchTradeAggregate } from "@/lib/statCan";

export async function GET(
	request: Request,
	{ params }: { params: Promise<{ hsCode: string }> },
) {
	const { hsCode } = await params;
	const { searchParams } = new URL(request.url);
	const brand = searchParams.get("brand") ?? "";

	const def = getCommodityByHsCode(hsCode);
	if (!def) {
		return NextResponse.json(
			{ error: "Unsupported HS code for MVP" },
			{ status: 400 },
		);
	}

	try {
		const tradeData = await fetchTradeAggregate(hsCode);
		const brandMatch = brand ? matchBrandToImporter(brand) : null;

		let shipments: Awaited<ReturnType<typeof searchBillOfLading>> = [];
		if (brandMatch) {
			const keyword = def.commodity === "olive_oil" ? "olive" : def.commodity;
			shipments = await searchBillOfLading(brandMatch.importer, keyword);
			if (shipments.length === 0) {
				shipments = getDemoShipments(brandMatch.importer, def.commodity);
			}
		}

		return NextResponse.json({ tradeData, brandMatch, shipments });
	} catch (error) {
		const message =
			error instanceof Error ? error.message : "Provenance lookup failed";
		return NextResponse.json({ error: message }, { status: 502 });
	}
}
