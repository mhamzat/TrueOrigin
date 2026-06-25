import type { OffProduct } from "@/lib/types";

interface ProductCardProps {
	product: OffProduct;
}

export function ProductCard({ product }: ProductCardProps) {
	const labelClaims = [
		product.origins && { label: "Origins (label)", value: product.origins },
		product.manufacturingPlaces && {
			label: "Manufacturing",
			value: product.manufacturingPlaces,
		},
		product.countries && { label: "Countries tag", value: product.countries },
	].filter(Boolean) as { label: string; value: string }[];

	return (
		<section className="rounded-xl border border-card-border bg-card p-4 space-y-3">
			<div className="flex gap-3">
				{product.imageUrl && (
					<img
						src={product.imageUrl}
						alt={product.productName}
						className="h-20 w-20 rounded-lg object-cover bg-black/20"
					/>
				)}
				<div className="min-w-0 flex-1">
					<h2 className="font-semibold leading-tight">{product.productName}</h2>
					{product.brands && (
						<p className="text-sm text-foreground/70 mt-0.5">
							{product.brands}
						</p>
					)}
					<p className="text-xs text-foreground/50 mt-1 font-mono">
						{product.barcode}
					</p>
				</div>
			</div>

			{product.categories.length > 0 && (
				<div>
					<p className="text-xs uppercase tracking-wide text-foreground/50 mb-1">
						Categories
					</p>
					<div className="flex flex-wrap gap-1.5">
						{product.categories.slice(0, 5).map((cat) => (
							<span
								key={cat}
								className="rounded-full bg-accent-muted/40 px-2 py-0.5 text-xs text-accent"
							>
								{cat}
							</span>
						))}
					</div>
				</div>
			)}

			{labelClaims.length > 0 && (
				<div className="border-t border-card-border pt-3 space-y-2">
					<p className="text-xs uppercase tracking-wide text-foreground/50">
						What the label says
					</p>
					{labelClaims.map((claim) => (
						<div key={claim.label} className="text-sm">
							<span className="text-foreground/60">{claim.label}: </span>
							<span>{claim.value}</span>
						</div>
					))}
				</div>
			)}
		</section>
	);
}
