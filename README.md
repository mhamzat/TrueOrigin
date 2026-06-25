# TrueOrigin

A consumer-facing barcode scanner that exposes **geopolitical provenance** for single-ingredient commodities (dates, honey, olive oil) sold in Toronto grocery stores.

Instead of trusting misleading labels or barcode prefixes, TrueOrigin layers public trade data to show where food was likely grown.

## Problem

Canadian labeling laws allow products to claim local origin after repackaging, even when 100% of the raw ingredient was grown overseas. Barcode prefixes only indicate where a company registered its GS1 code — not farm origin.

## How it works

```
Scan barcode → Open Food Facts (brand/label) → HS code classification
  → Statistics Canada import aggregates → Brand→importer map → Optional BoL enrichment
  → Provenance report
```

## Local development

```bash
npm install
cp .env.example .env.local   # optional: add APIFY_API_TOKEN for shipment enrichment
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Data sources

| Source                                                                                        | Purpose                                         | License / access      |
| --------------------------------------------------------------------------------------------- | ----------------------------------------------- | --------------------- |
| [Open Food Facts](https://world.openfoodfacts.org)                                            | Barcode → product, brand, label claims          | Open Database License |
| [Statistics Canada WDS](https://www.statcan.gc.ca/en/developers/wds)                          | Canadian import aggregates by HS code & country | Open Government       |
| [Canadian Importers Database](https://open.canada.ca)                                         | Company-level import profiles                   | Open Government       |
| [Apify Port Examiner BoL scraper](https://apify.com/fortuitous_pirate/bill-of-lading-scraper) | US customs shipment records (optional)          | Free tier             |

## MVP limitations

- **No per-batch Canadian bills of lading** — free public data is aggregate or US-centric.
- **Confidence scoring** reflects evidence quality, not certainty about a specific package.
- **Private-label products** (No Name, President's Choice) may be missing from Open Food Facts; see `/demo` for seeded barcodes.

## Project structure

```
src/
├── app/           # Pages and API routes
├── components/    # Scanner, product card, provenance report
├── lib/           # Data source integrations
└── data/          # Seed brand/importer maps and demo barcodes
```

## License

Private prototype — not yet licensed for distribution.
