# Maison Vey Brand MIS

## Start the website

1. If you received a ZIP file, extract the entire project. Keep the folders and files together.
2. Open the project folder and double-click [index.html](index.html). For the tested setup, use Google Chrome.
3. Look for **Brand MIS**, **March 2026**, and the **Choose files** button.

The website runs offline. No installation, local server, or internet connection is required.

On macOS, you can also launch the site from Terminal inside the project folder.

```sh
open -a "Google Chrome" index.html
```

## Generate a report

Click **Choose files** and select all three Excel workbooks together, or drag them onto the import area. The order and filenames can vary. Each file must be an `.xlsx` under 4 MB and follow the March 2026 layout.

| Example filename | Required worksheet names |
| --- | --- |
| `Q1_Tally_PL_Export_Mar26.xlsx` | `Sheet1` |
| `Q2_Sales_Register_Mar26.xlsx` | `Sales Register` |
| `Q3_Stock_and_Ledger_Map_Mar26.xlsx` | `Closing Stock` and `Opening Stock & Ledger Map` |

The report appears automatically. Review **Sales reconciliation** and investigate any nonzero difference before relying on the figures.

- **Download Excel** beside **Profit & loss** saves the standalone statement.
- **Download full MIS** at the bottom saves the Brand MIS workbook with the Tally check.
- **Clear session** resets the page so you can import another set of files.

The browser processes the workbooks locally. Clearing the session leaves downloaded files on disk. Store them in a private location.

## Troubleshooting

- **Choose files does nothing or the page looks unstyled.** Open the extracted `index.html` with JavaScript enabled. Keep `app.js`, `styles.css`, `jszip.min.js`, and the `domain/`, `excel/`, `templates/`, and `ui/` folders alongside it.
- **Import fails.** Check the worksheet names, reporting period, and column headings. Use original source exports with values only. The importer rejects formulas and Excel errors. Keep blank cost-centre entries as supplied and check any missing required amounts against the source.
