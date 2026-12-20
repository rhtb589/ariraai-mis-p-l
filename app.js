'use strict';
// Classic scripts keep file:// support without a local server or network access.
const exportSheet = createExporter(JSZip, downloadWorkbook);
const reports = {
    downloadPL: { sheet: 'Profit & loss', source: plTemplate, fill: fillProfitAndLoss },
    save: { sheet: 'Brand MIS', source: brandMisTemplate, fill: fillBrandMis }
};
const actions = Object.fromEntries(Object.entries(reports).map(([button, config]) => [button, result => exportSheet(config, result)]));
bindImports(async (files) => {
    const books = await Promise.all(files.map(file => readWorkbook(file, JSZip)));
    const sheets = new Map();
    for (const book of books) {
        for (const [name, rows] of book) {
            check(!sheets.has(name), 'Duplicate worksheet. Select each source workbook once.');
            sheets.set(name, rows);
        }
    }
    check(sheets.size === 4);
    show(calculate(sheets), actions);
});
