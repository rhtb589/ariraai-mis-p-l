'use strict';
const heads = { 9: 'Purchases', 16: 'Rent & Utilities', 17: 'Manpower', 18: 'Marketing', 19: 'Other Expenses', 25: 'Sales (check only)' };
function readOpeningStockAndLedgerMap(map) {
    const mapping = new Map();
    map.slice(4).forEach(r => {
        const k = Object.keys(heads).find(k => heads[k] === r.B);
        check(k && r.A && !mapping.has(r.A), 'Check the ledger map for missing or duplicate entries.');
        mapping.set(r.A, k);
    });
    return { opening: money(map[1].B, 'opening stock'), mapping };
}
