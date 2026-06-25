"use client";

import { useCallback, useState } from "react";
import { BarcodeScanner } from "@/components/BarcodeScanner";
import { ProductCard } from "@/components/ProductCard";
import { ProvenanceReport } from "@/components/ProvenanceReport";
import type { ProvenanceResult } from "@/lib/types";

export default function HomePage() {
	const [barcode, setBarcode] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [result, setResult] = useState<ProvenanceResult | null>(null);

	const lookup = useCallback(async (code: string) => {
		const normalized = code.replace(/\D/g, "");
		if (normalized.length < 8) {
			setError("Enter a valid barcode (at least 8 digits).");
			return;
		}

		setBarcode(normalized);
		setLoading(true);
		setError(null);
		setResult(null);

		try {
			const res = await fetch(`/api/lookup/${normalized}`);
			const data = await res.json();

			if (!res.ok) {
				setError(data.error ?? "Lookup failed");
				return;
			}

			setResult(data as ProvenanceResult);
		} catch {
			setError("Network error. Check your connection and try again.");
		} finally {
			setLoading(false);
		}
	}, []);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		void lookup(barcode);
	};

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-2xl font-bold tracking-tight">
					Where was this really grown?
				</h1>
				<p className="text-foreground/60 text-sm mt-1">
					Scan a barcode to audit dates, honey, or olive oil against public
					trade records.
				</p>
			</div>

			<BarcodeScanner onScan={(code) => void lookup(code)} disabled={loading} />

			<form onSubmit={handleSubmit} className="flex gap-2">
				<input
					type="text"
					inputMode="numeric"
					placeholder="Or enter barcode manually"
					value={barcode}
					onChange={(e) => setBarcode(e.target.value)}
					className="flex-1 rounded-lg border border-card-border bg-card px-3 py-2.5 text-sm font-mono placeholder:text-foreground/30 focus:outline-none focus:border-accent/50"
				/>
				<button
					type="submit"
					disabled={loading}
					className="rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-background hover:bg-accent/90 disabled:opacity-50 transition-colors"
				>
					{loading ? "…" : "Look up"}
				</button>
			</form>

			{error && (
				<div className="rounded-lg border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
					{error}
				</div>
			)}

			{loading && (
				<div className="text-center text-sm text-foreground/50 py-8">
					Querying Open Food Facts and trade data…
				</div>
			)}

			{result && !loading && (
				<div className="space-y-4">
					<ProductCard product={result.product} />
					<ProvenanceReport result={result} />
				</div>
			)}
		</div>
	);
}
