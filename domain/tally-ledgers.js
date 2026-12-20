'use strict';
function calculateLedgers(t, ledgerMap, add) {
    const mapping = new Map(ledgerMap), detail = [];
    let blanks = 0;
    let group, subtotal = 0;
    function reconcile() { if (group !== undefined)
        check(group === subtotal, 'Tally ledger totals disagree with their group.'); }
    t.slice(6).forEach((r, i) => {
        const name = r.A.trim(), a = money(r.F, 'Tally F' + (i + 6));
        if (['Sales Accounts', 'Purchase Accounts', 'Indirect Expenses'].includes(name)) {
            reconcile();
            group = a;
            subtotal = 0;
            return;
        }
        const k = mapping.get(name);
        check(k, 'Unmapped or duplicate ledger at Tally row ' + (i + 6));
        mapping.delete(name);
        const sum = ['C', 'D', 'E'].reduce((v, c) => { if (r[c] == null) {
            blanks++;
            return v;
        } return v + money(r[c], 'Tally ' + c + (i + 6)); }, 0);
        check(sum === a, 'Cost centres disagree with Tally total at row ' + (i + 6));
        subtotal += a;
        add(k, a);
        detail.push([name, heads[k], a]);
    });
    reconcile();
    check(!mapping.size && Object.values(heads).every(head => detail.some(row => row[1] === head)), 'Missing mapped Tally ledger.');
    return { blanks, detail };
}
