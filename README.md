# SSC CPO 2026 HUB

Open `index.html` (double-click works; for the PDF "Download HTML" button host it, e.g. GitHub Pages).

## What is inside
| | |
|---|---|
| Chapterwise PYQ | 83 chapters, 181 parts (1-25 Q each), subject -> chapter -> sub-topic dropdowns |
| Full mocks | 12 mocks, 100 Q, +1 / -0.25, 4 locked sections |
| Sectionals | cut out of the full mocks at run-time: 12 x 4 = 48 (25 Q, 15 min) |
| Search bar | type any topic / chapter / mock, Enter or click jumps to it |

## Saved page types
All saved / Chapterwise / Full mocks / **Sectionals** (questions saved while solving a sectional are kept under their own type: `Mock > Subject`).

## The 5 changes
1. **Saved = identity only.** Stored as `setcode|questionid|yourOption|time|subject` (~26 bytes). 1000 saved questions = 26 KB. The question is loaded from `data/` when you open Saved.
2. **PDF response sheet.** Result page -> *Response Sheet PDF* -> choose filter / language / solutions -> new tab -> *Save as PDF*. One question per A4 page; a summary page first. Text size steps down automatically (t0..t12) so a question never spills to the next page.
3. **Rich typography.** Bundled fonts (Inter 300/400/500/700/900, Source Serif 4, Noto Sans Devanagari, JetBrains Mono, Space Grotesk), bold/light/black weights, blue/orange/green/red accents, highlighter marks (`mark`, `.hl-y/.hl-g/.hl-b/.hl-o/.hl-p`), images + inline SVG scaled to fit, KaTeX maths pre-rendered.
4. **Same PDF for Saved questions.** Saved page -> *Open PDF sheet* (respects type / subject / chapter / result / search filters).
5. **Dropdown based hub** (no block cards) + topic search.

## WeasyPrint (premium, guaranteed one page per question)
In the PDF tab press **Download HTML (for WeasyPrint)**, then:
    pip install weasyprint
    python tools/make_pdf.py Response-m012.html
WeasyPrint lays out every page and raises the size tier of any page that is too tall until it fits.

## Rebuild data
    python tools/build_data.py --chapterwise source/Cpo26chapterwise.json --fullmocks source/Cpo26fullmocks.json
then bump `dataVersion` in `assets/config.js`. Never delete `tools/codes.json` (saved questions refer to its short codes).
