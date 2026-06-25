export type Commodity = "dates" | "honey" | "olive_oil" | "unknown";

export type Confidence = "high" | "medium" | "low";

export interface OffProduct {
	barcode: string;
	productName: string;
	brands: string;
	categories: string[];
	origins: string;
	manufacturingPlaces: string;
	countries: string;
	imageUrl?: string;
}

export interface CommodityClassification {
	commodity: Commodity;
	hsCode: string | null;
	confidence: Confidence;
	matchedKeywords: string[];
}

export interface OriginCountry {
	country: string;
	sharePercent: number;
	importValueCad?: number;
}

export interface TradeAggregate {
	hsCode: string;
	commodity: Commodity;
	period: string;
	topOrigins: OriginCountry[];
	totalImportValueCad?: number;
	source: string;
}

export interface BrandImporterMatch {
	brand: string;
	importer: string;
	parentCompany: string;
	notes?: string;
	confidence: Confidence;
}

export interface ShipmentRecord {
	shipper: string;
	consignee: string;
	cargoDescription: string;
	originPort?: string;
	destinationPort?: string;
	arrivalDate?: string;
	country?: string;
}

export interface ProvenanceResult {
	product: OffProduct;
	classification: CommodityClassification;
	tradeData: TradeAggregate | null;
	brandMatch: BrandImporterMatch | null;
	shipments: ShipmentRecord[];
	verdict: Confidence;
	disclaimer: string;
}
