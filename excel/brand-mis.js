'use strict';
function fillBrandMis(xml, { b, terms }) {
    const formulas = { 6: 'ROUND(B4-B5,2)', 11: 'ROUND(B8+B9-B10,2)', 13: 'ROUND(B6-B11,2)', 14: 'IF(B6=0,"",B13/B6)', 20: 'ROUND(SUM(B16:B19),2)', 22: 'ROUND(B13-B20,2)', 23: 'IF(B6=0,"",B22/B6)', 26: 'ROUND(B6-B25,2)' };
    for (const [k, values] of Object.entries(terms)) {
        const f = 'ROUND(' + values.map(v => '(' + v + ')').join('+') + ',2)';
        if (f.length < 8000)
            formulas[k] = f;
    }
    for (const [k, v] of Object.entries(b)) {
        const re = new RegExp('<c r="B' + k + '" s="(4|6)" t="n"></c>');
        check(re.test(xml));
        xml = xml.replace(re, '<c r="B' + k + '" s="$1" t="' + (v == null ? 'str' : 'n') + '">' + (formulas[k] ? '<f>' + formulas[k] + '</f>' : '') + '<v>' + (v == null ? '' : k === '14' || k === '23' ? v : v / 100) + '</v></c>');
    }
    return xml;
}
