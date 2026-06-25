"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { ProvenanceReport } from "@/components/ProvenanceReport";
import { getAllSeedEntries } from "@/lib/seedProducts";
import type { ProvenanceResult } from "@/lib/types";

const seeds = getAllSeedEntries();

export default function DemoPage() {
	const [selected, setSelected] = useState<string | null>(null);
	const [result, setResult] = useState<ProvenanceResult | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const lookup = useCallback(async (barcode: string) => {
		setSelected(barcode);
		setLoading(true);
		setError(null);
		setResult(null);

		try {
			const res = await fetch(`/api/lookup/${barcode}`);
			const data = await res.json();

			if (!res.ok) {
				setError(data.error ?? "Lookup failed");
				return;
			}

			setResult(data as ProvenanceResult);
		} catch {
			setError("Network error.");
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		if (seeds.length > 0) {
			void lookup(seeds[0].barcode);
		}
	}, [lookup]);

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-2xl font-bold tracking-tight">
					Toronto Dates Demo
				</h1>
				<p className="text-foreground/60 text-sm mt-1">
					Pre-seeded barcodes from Loblaws, Metro, and Bulk Barn — the
					&ldquo;Box of Dates&rdquo; proof case.
				</p>
			</div>

			<ul className="space-y-2">
				{seeds.map((seed) => (
					<li key={`${seed.barcode}-${seed.name}`}>
						<button
							type="button"
							onClick={() => void lookup(seed.barcode)}
							className={`w-full rounded-xl border p-3 text-left transition-colors ${
								selected === seed.barcode
									? "border-accent bg-accent-muted/20"
									: "border-card-border bg-card hover:border-accent/30"
							}`}
						>
							<p className="font-medium text-sm">{seed.name}</p>
							<p className="text-xs text-foreground/60 mt-0.5">
								{seed.brand} · {seed.store}
							</p>
							<p className="text-xs text-foreground/40 font-mono mt-1">
								{seed.barcode}
							</p>
						</button>
					</li>
				))}
			</ul>

			{loading && (
				<p className="text-sm text-foreground/50 text-center py-4">Loading…</p>
			)}

			{error && (
				<div className="rounded-lg border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
					{error}
					<p className="text-xs mt-2 text-foreground/50">
						Product may not be in Open Food Facts yet.{" "}
						<Link href="/" className="text-accent underline">
							Try scanning the physical package
						</Link>
						.
					</p>
				</div>
			)}

			{result && !loading && (
				<div className="space-y-4 border-t border-card-border pt-6">
					<ProductCard product={result.product} />
					<ProvenanceReport result={result} />
				</div>
			)}
		</div>
	);
}
