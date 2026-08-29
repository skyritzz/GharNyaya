# GharNyaya

Mobile-first Haryana delayed-possession prototype built with Next.js, TypeScript, and Tailwind CSS.

## Flow

1. Upload or choose a synthetic Builder–Buyer Agreement.
2. Local mocked extraction returns either a clean record or an ambiguous grace-period record, both editable with source references.
3. `lib/calculator.ts` deterministically applies Section 18 simple interest: amount paid × (SBI highest MCLR + 2%) × delay days / 365.
4. A CRA-I-formatted **draft for review** opens in a print dialog to save as PDF.
5. Summary shows simulated registration verification, mock authentication, and next actions.

`SBI_HIGHEST_MCLR` is a single configurable constant. No real government lookups, filing, credentials, personal data, or OpenAI calls are used in this phase. To add real extraction later, put it behind `USE_REAL_EXTRACTION=true` while preserving the returned case-data shape.

## Run

`npm install && npm run dev`

`npm test` runs calculation edge cases including leap-year, zero-delay, grace-period, and simple-interest coverage.
