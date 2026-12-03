# GOO departments — content changes

## Added

- Added the “המחלקות שלנו” section to the home page from the approved `departments.json` content.
- Added static pages for GOO CFO, GOO Trade, GOO Tech, GOO Travel, and GOO Real Estate.
- Added shared department content in `app/departments-data.ts`.

## Public-name audit

- Checked the existing published site content in `app/`, `content/`, and `public/` for Medici (in any casing), BDO, Netofun, and the supplied private names in Hebrew and English.
- No matching public-site references existed, so no existing card or sentence required replacement.
- Travel content is presented generically as “Travel-tech” and “תשתית B2B לתיירות”, in line with the approved content rules.
- `README.md`, `REPORT.md`, and `BRIEF.md` are excluded by `.vercelignore`; they were not changed.
