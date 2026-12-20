'use strict';
function calculateSales(sales, add) {
    let returns = 0;
    const bills = new Set();
    sales.slice(4).forEach((r, i) => {
        check(['Sale', 'Return'].includes(r.D) && r.C && !bills.has(r.C) && ['MV-RIV', 'MV-NGT'].includes(r.A), 'Check sales type, store or duplicate bill at row ' + (i + 4));
        bills.add(r.C);
        let a = money(r.F, 'sales F' + (i + 4)), g = money(r.G, 'sales G' + (i + 4));
        if (r.D === 'Return') {
            returns++;
            a = -Math.abs(a);
            g = -Math.abs(g);
        }
        check(Math.abs(g) <= Math.abs(a) && (r.D === 'Return' || a >= 0 && g >= 0));
        add(4, a);
        add(5, g);
    });
    check(bills.size, 'Empty sales register.');
    return { returns, count: bills.size };
}
