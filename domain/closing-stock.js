'use strict';
function calculateClosingStock(stock, add) {
    let excluded = 0, owned = false;
    stock.slice(4).forEach((r, i) => {
        const a = money(r.G, 'stock G' + (i + 4));
        check(['Outright', 'Consignment'].includes(r.D), 'Unknown ownership at stock row ' + (i + 4));
        if (r.D === 'Outright') {
            owned = true;
            add(10, a);
        }
        else
            excluded += a;
    });
    check(owned, 'No outright closing stock rows found.');
    return { excluded };
}
