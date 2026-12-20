'use strict';
function check(ok, msg = 'Unexpected workbook layout. Select the three March 2026 source files.') { if (!ok)
    throw Error(msg); }
function money(x, where) { const n = Math.round(x * 100); check(typeof x === 'number' && Number.isSafeInteger(n) && Math.abs(n - x * 100) < 0.0001, 'Missing or invalid amount in ' + where); return n; }
