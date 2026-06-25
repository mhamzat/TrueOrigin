## 🛑 The Core Problem: Sourcing Asymmetry

### 1. The "Substantial Transformation" Loophole

Current labeling laws allow a product to claim it is "Made in [Country X]" or feature prominent local branding if it undergoes significant processing, cleaning, pitting, or repackaging in that country, **even if 100% of the raw agricultural ingredient was grown in Country Y.**

### 2. Misleading Barcode Prefixes (GS1 Data)

Most consumer-facing apps look at the first three digits of a barcode to determine origin. This is a false metric. The prefix only indicates **where the corporate headquarters registered the barcode**, not where the item was farmed. (e.g., A Toronto-distributed brand will display a Canadian barcode for a product entirely grown in North Africa).

### 3. Data Is Hidden, Not Absent

The data proving where ingredients actually come from _does_ exist in public maritime shipping manifests (Bills of Lading) and customs records. However, this data is locked inside complex, expensive B2B enterprise databases (like ImportYeti or Panjiva) and has **never been connected to a consumer-facing barcode scanner.**

---

## 🎯 The Target Use Case: "The Box of Dates"

Because Canada cannot grow dates commercially, 100% of the dates found in Toronto grocery stores (Loblaws, Metro, Bulk Barn) are imported. Yet, labels routinely obfuscate this by highlighting local corporate branding, packaging addresses, or utilizing private labels (like _No Name_ or _President's Choice_).

### The Detective Methodology

Your prototype bypasses the physical label by using a multi-step digital audit:

```
[Scan Standard Barcode]
       │
       ▼
[Identify Corporate Entity & Brand]
       │
       ▼
[Query Global Customs Data for specific HS Code (e.g., 080410 for Dates)]
       │
       ▼
[Match Brand to recent bulk shipping manifests from overseas ports]
       │
       ▼
[Display True Sourcing Record to Consumer]

```

---

## 🚀 Why This Is Not "Reinventing the Wheel"

Existing mainstream consumer apps completely ignore this specific problem, leaving the market entirely wide open for your tool:

| App                 | What it tracks                               | Why it fails your problem                                          |
| ------------------- | -------------------------------------------- | ------------------------------------------------------------------ |
| **Yuka**            | Nutrition & chemical additives               | Doesn't look at geography or supply chains.                        |
| **Buycott**         | Corporate politics & ownership               | Tracks the company's ethics, not the food batch's physical origin. |
| **Open Food Facts** | Crowd-sourced label data                     | Can only repeat the misleading text printed on the box.            |
| **Your App**        | **Geopolitical Provenance & Sourcing Truth** | Uses B2B customs data to audit and expose the label's claims.      |

---

> **Project Scope for Prototype:** Focus strictly on **single-ingredient commodities** (Dates, Honey, Olive Oil) sold in Toronto. Because they have a single point of origin and a specific customs Harmonized System (HS) code, they provide the cleanest data to prove the "packaged vs. grown" deception.
