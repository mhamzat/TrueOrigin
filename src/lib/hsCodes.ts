import type { Commodity } from "./types";

export interface HsCommodityDef {
	commodity: Commodity;
	hsCode: string;
	label: string;
	keywords: string[];
	categoryTags: string[];
}

export const HS_COMMODITIES: HsCommodityDef[] = [
	{
		commodity: "dates",
		hsCode: "080410",
		label: "Dates",
		keywords: ["date", "dates", "medjool", "deglet", "ajwa", "khudri"],
		categoryTags: ["dates", "dried-dates", "fruits"],
	},
	{
		commodity: "honey",
		hsCode: "0409",
		label: "Honey",
		keywords: ["honey", "raw honey", "manuka", "buckwheat honey"],
		categoryTags: ["honeys", "honey", "bee-products"],
	},
	{
		commodity: "olive_oil",
		hsCode: "1509",
		label: "Olive oil",
		keywords: [
			"olive oil",
			"extra virgin",
			"evoo",
			"virgin olive",
			"olive-oil",
		],
		categoryTags: [
			"olive-oils",
			"olive-oil",
			"plant-based-foods-and-beverages",
		],
	},
];

export function getCommodityByHsCode(
	hsCode: string,
): HsCommodityDef | undefined {
	return HS_COMMODITIES.find((c) => c.hsCode === hsCode);
}
