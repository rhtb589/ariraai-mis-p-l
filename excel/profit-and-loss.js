'use strict';
function fillProfitAndLoss(xml, { b }) {
    const formulas = {
        5: 'ROUND(B3-B4,2)', 9: 'ROUND(B6+B7-B8,2)', 10: 'ROUND(B5-B9,2)',
        11: 'IF(B5=0,"",B10/B5)', 16: 'ROUND(SUM(B12:B15),2)',
        17: 'ROUND(B10-B16,2)', 18: 'IF(B5=0,"",B17/B5)'
    };
    const keys = Object.keys(labels).map(Number).filter(k => k < 25);
    keys.forEach((key, index) => {
        const row = index + 3;
        const value = b[key];
        const formula = formulas[row];
        const marker = 't="n"><x:v>' + (90001 + index) + '</x:v>';
        check(xml.includes(marker), 'Could not populate statement row ' + row);
        const cached = value == null ? '' : [14, 23].includes(key) ? value : value / 100;
        xml = xml.replace(marker, 't="' + (value == null ? 'str' : 'n') + '">' +
            (formula ? '<x:f>' + formula + '</x:f>' : '') + '<x:v>' + cached + '</x:v>');
    });
    return xml;
}
