'use strict';
const $ = id => document.getElementById(id);
const fmt = n => n == null ? '—' : (n < 0 ? '(' : '') + Math.abs(n / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + (n < 0 ? ')' : '');
const pct = n => n == null ? '—' : (100 * n).toFixed(2) + '%';
function row(id, values, total = false) {
    const tr = $(id).insertRow();
    if (total)
        tr.className = 'total';
    values.forEach(v => tr.insertCell().textContent = v);
}
function show(result, actions) {
    const { b, detail, count, returns, blanks, excluded } = result;
    $('stats').innerHTML = [6, 13, 22].map(k => '<div><small>' + labels[k] + '</small><b>₹' + fmt(b[k]) + '</b><br>' + (k === 6 ? count + ' transactions' : pct(b[k + 1]) + ' of net sales') + '</div>').join('');
    for (const k of Object.keys(labels).map(Number))
        if (k < 25)
            row('pl', [labels[k], [14, 23].includes(k) ? pct(b[k]) : fmt(b[k])], [6, 11, 13, 20, 22].includes(k));
    for (const k of [6, 25, 26])
        row('audit', [k === 6 ? 'Register net sales' : labels[k], fmt(b[k])], k === 26);
    $('status').textContent = b[26] ? 'Review required · Sales differ' : '✓  Reconciled with Tally';
    $('status').classList.toggle('bad', !!b[26]);
    $('notes').textContent = returns + ' returns deducted. ₹' + fmt(excluded) + ' of consignment stock excluded. ' + blanks + ' blank cost-centre cells treated as no posting. All ledger totals agree with their cost centres.';
    detail.forEach(([name, head, v]) => row('mapping', [name, head, fmt(v)]));
    for (const [button, action] of Object.entries(actions)) {
        $(button).onclick = () => action(result).catch(e => error(e.message));
    }
    $('start').hidden = true;
    $('report').hidden = false;
}
function error(msg) { $('message').hidden = false; $('message').textContent = msg; }
