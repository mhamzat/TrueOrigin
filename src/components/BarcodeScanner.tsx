"use client";

import { Html5Qrcode } from "html5-qrcode";
import { useCallback, useEffect, useId, useRef, useState } from "react";

interface BarcodeScannerProps {
	onScan: (barcode: string) => void;
	disabled?: boolean;
}

export function BarcodeScanner({ onScan, disabled }: BarcodeScannerProps) {
	const scannerId = useId().replace(/:/g, "");
	const containerId = `scanner-${scannerId}`;
	const scannerRef = useRef<Html5Qrcode | null>(null);
	const [active, setActive] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const stopScanner = useCallback(async () => {
		if (scannerRef.current) {
			try {
				await scannerRef.current.stop();
				scannerRef.current.clear();
			} catch {
				// scanner may already be stopped
			}
			scannerRef.current = null;
		}
		setActive(false);
	}, []);

	const startScanner = useCallback(async () => {
		setError(null);
		await stopScanner();

		const scanner = new Html5Qrcode(containerId);
		scannerRef.current = scanner;

		try {
			await scanner.start(
				{ facingMode: "environment" },
				{ fps: 10, qrbox: { width: 260, height: 160 } },
				(decoded) => {
					const code = decoded.replace(/\D/g, "");
					if (code.length >= 8) {
						onScan(code);
						void stopScanner();
					}
				},
				() => {},
			);
			setActive(true);
		} catch {
			setError("Camera access denied or unavailable. Use manual entry below.");
			scannerRef.current = null;
		}
	}, [containerId, onScan, stopScanner]);

	useEffect(() => {
		return () => {
			void stopScanner();
		};
	}, [stopScanner]);

	return (
		<div className="space-y-3">
			<div
				id={containerId}
				className="overflow-hidden rounded-xl border border-card-border bg-black/40 min-h-[200px]"
			/>
			<div className="flex gap-2">
				{!active ? (
					<button
						type="button"
						onClick={() => void startScanner()}
						disabled={disabled}
						className="flex-1 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-background hover:bg-accent/90 disabled:opacity-50 transition-colors"
					>
						Start camera
					</button>
				) : (
					<button
						type="button"
						onClick={() => void stopScanner()}
						className="flex-1 rounded-lg border border-card-border px-4 py-2.5 text-sm hover:border-accent/50 transition-colors"
					>
						Stop camera
					</button>
				)}
			</div>
			{error && <p className="text-sm text-warning">{error}</p>}
		</div>
	);
}
