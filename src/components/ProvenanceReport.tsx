import type { Confidence, ProvenanceResult } from "@/lib/types";

interface ProvenanceReportProps {
	result: ProvenanceResult;
}

const VERDICT_STYLES: Record<
	Confidence,
	{ bg: string; text: string; label: string }
> = {
	high: {
		bg: "bg-accent-muted/60 border-accent/40",
		text: "text-accent",
		label: "High confidence",
	},
	medium: {
		bg: "bg-warning/10 border-warning/30",
		text: "text-warning",
		label: "Medium confidence",
	},
	low: {
		bg: "bg-danger/10 border-danger/30",
		text: "text-danger",
		label: "Low confidence",
	},
};

const COMMODITY_LABELS: Record<string, string> = {
	dates: "Dates",
	honey: "Honey",
	olive_oil: "Olive oil",
	unknown: "Unknown commodity",
};

export function ProvenanceReport({ result }: ProvenanceReportProps) {
	const {
		classification,
		tradeData,
		brandMatch,
		shipments,
		verdict,
		disclaimer,
	} = result;
	const style = VERDICT_STYLES[verdict];

	const topOrigin = tradeData?.topOrigins[0];

	return (
		<section className="space-y-4">
			<div className={`rounded-xl border p-4 ${style.bg}`}>
				<p className={`text-sm font-medium ${style.text}`}>{style.label}</p>
				<p className="mt-2 text-lg font-semibold leading-snug">
					{classification.commodity !== "unknown" && topOrigin ? (
						<>
							Canada imports{" "}
							{COMMODITY_LABELS[classification.commodity]?.toLowerCase()}{" "}
							primarily from{" "}
							<span className="text-accent">{topOrigin.country}</span>
							{topOrigin.sharePercent > 0 && (
								<span className="text-foreground/70 text-base font-normal">
									{" "}
									(~{topOrigin.sharePercent}% of imports)
								</span>
							)}
						</>
					) : (
						"Could not classify this product into an MVP commodity (dates, honey, olive oil)."
					)}
				</p>
				{classification.hsCode && (
					<p className="text-xs text-foreground/50 mt-2 font-mono">
						HS {classification.hsCode} · matched:{" "}
						{classification.matchedKeywords.join(", ") || "none"}
					</p>
				)}
			</div>

			{tradeData && (
				<div className="rounded-xl border border-card-border bg-card p-4 space-y-3">
					<h3 className="font-medium">Trade data — {tradeData.period}</h3>
					<p className="text-xs text-foreground/50">{tradeData.source}</p>
					<ul className="space-y-2">
						{tradeData.topOrigins.map((origin) => (
							<li key={origin.country} className="flex items-center gap-3">
								<div className="flex-1 text-sm">{origin.country}</div>
								<div className="w-24 h-2 rounded-full bg-card-border overflow-hidden">
									<div
										className="h-full bg-accent rounded-full"
										style={{ width: `${origin.sharePercent}%` }}
									/>
								</div>
								<span className="text-xs text-foreground/60 w-8 text-right">
									{origin.sharePercent}%
								</span>
							</li>
						))}
					</ul>
					{tradeData.totalImportValueCad && (
						<p className="text-xs text-foreground/50 pt-1">
							Total Canadian imports: ~
							{new Intl.NumberFormat("en-CA", {
								style: "currency",
								currency: "CAD",
								notation: "compact",
							}).format(tradeData.totalImportValueCad)}
						</p>
					)}
				</div>
			)}

			{brandMatch && (
				<div className="rounded-xl border border-card-border bg-card p-4 space-y-2">
					<h3 className="font-medium">Likely importer</h3>
					<p className="text-sm">
						<span className="text-foreground/60">Brand: </span>
						{brandMatch.brand}
					</p>
					<p className="text-sm">
						<span className="text-foreground/60">Importer: </span>
						{brandMatch.importer}
					</p>
					{brandMatch.notes && (
						<p className="text-xs text-foreground/50">{brandMatch.notes}</p>
					)}
				</div>
			)}

			{shipments.length > 0 && (
				<div className="rounded-xl border border-card-border bg-card p-4 space-y-3">
					<h3 className="font-medium">Shipment evidence</h3>
					<p className="text-xs text-foreground/50">
						Recent customs records matching importer + commodity
					</p>
					{shipments.map((s, i) => (
						<div
							key={i}
							className="rounded-lg border border-card-border/60 p-3 text-sm space-y-1"
						>
							<p>
								<span className="text-foreground/60">From: </span>
								{s.country ?? s.originPort ?? "Unknown"}
							</p>
							<p>
								<span className="text-foreground/60">Shipper: </span>
								{s.shipper}
							</p>
							<p>
								<span className="text-foreground/60">Cargo: </span>
								{s.cargoDescription}
							</p>
							{s.arrivalDate && (
								<p className="text-xs text-foreground/50">
									Arrived {s.arrivalDate}
									{s.destinationPort ? ` → ${s.destinationPort}` : ""}
								</p>
							)}
						</div>
					))}
				</div>
			)}

			<p className="text-xs text-foreground/40 italic px-1">{disclaimer}</p>
		</section>
	);
}
