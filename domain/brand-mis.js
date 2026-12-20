'use strict';
const labels = { 4: 'Gross sales including GST', 5: 'Less GST', 6: 'Net sales', 8: 'Opening stock', 9: 'Purchases', 10: 'Less owned closing stock', 11: 'Cost of goods sold', 13: 'Gross margin', 14: 'Gross margin %', 16: 'Rent & utilities', 17: 'Manpower', 18: 'Marketing', 19: 'Other expenses', 20: 'Total operating expenses', 22: 'EBITDA', 23: 'EBITDA margin', 25: 'Tally sales ledger', 26: 'Difference' };
function calculate(s) {
    const t = s.get('Sheet1'), sales = s.get('Sales Register'), stock = s.get('Closing Stock'), map = s.get('Opening Stock & Ledger Map');
    check(t?.[5]?.F === 'Grand Total' && sales?.[3]?.G === 'GST Amount' && stock?.[3]?.G === 'Total Cost' && map?.[3]?.B === 'MIS Head');
    check(t[3].A === '1-Mar-26 to 31-Mar-26' && sales[1].A.includes('March 2026') && stock[1].A.includes('31-Mar-2026') && map[1].A.includes('1-Mar-2026'));
    // Keys correspond to the row numbers in the Brand MIS template. Amounts stay in paise.
    const { opening, mapping } = readOpeningStockAndLedgerMap(map);
    const b = { 4: 0, 5: 0, 8: opening, 10: 0 }, terms = {};
    function add(k, x) { b[k] = (b[k] ?? 0) + x; (terms[k] ??= []).push(x / 100); }
    const transactions = calculateSales(sales, add);
    const inventory = calculateClosingStock(stock, add);
    const ledgers = calculateLedgers(t, mapping, add);
    b[6] = b[4] - b[5];
    b[11] = b[8] + b[9] - b[10];
    b[13] = b[6] - b[11];
    b[20] = b[16] + b[17] + b[18] + b[19];
    b[22] = b[13] - b[20];
    b[26] = b[6] - b[25];
    for (const k of [14, 23])
        b[k] = b[6] ? b[k - 1] / b[6] : null;
    return { b, terms, ...transactions, ...inventory, ...ledgers, period: sales[1].A.match(/March 2026/)[0] };
}
