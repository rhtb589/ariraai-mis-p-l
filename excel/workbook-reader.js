'use strict';
async function readWorkbook(file, zip) {
    check(file.size < 4000000 && /\.xlsx$/i.test(file.name), 'Use .xlsx files under 4 MB.');
    const z = await zip.loadAsync(await file.arrayBuffer());
    async function xml(path) {
        const f = z.file(path);
        check(f);
        let size = 0;
        const data = await new Promise((resolve, reject) => {
            let chunks = [];
            f.internalStream('uint8array').on('data', function (chunk) {
                if ((size += chunk.length) > 5000000) {
                    this.pause();
                    reject(Error('Worksheet exceeds the size limit.'));
                }
                else
                    chunks.push(chunk);
            }).on('end', () => resolve(new Blob(chunks))).on('error', reject).resume();
        });
        const str = await data.text();
        check(!/<!DOCTYPE/i.test(str));
        const doc = new DOMParser().parseFromString(str, 'application/xml');
        check(!doc.querySelector('parsererror'));
        return doc;
    }
    const shared = z.file('xl/sharedStrings.xml') ? Array.from((await xml('xl/sharedStrings.xml')).querySelectorAll('si'), n => n.textContent) : [];
    const sheets = new Map();
    for (const [i, s] of [...(await xml('xl/workbook.xml')).querySelectorAll('sheet')].entries()) {
        check(i < 2);
        const doc = await xml('xl/worksheets/sheet' + (i + 1) + '.xml');
        const rows = [];
        for (const row of doc.querySelectorAll('sheetData row')) {
            const n = Number(row.getAttribute('r'));
            check(Number.isInteger(n) && n > 0 && n < 10000);
            const r = {};
            for (const c of row.querySelectorAll('c')) {
                const col = c.getAttribute('r').replace(/\d/g, ''), t = c.getAttribute('t');
                check(!c.querySelector('f') && t !== 'e', 'Use source exports without formulas or Excel errors.');
                const v = c.querySelector('v,is')?.textContent;
                if (v != null && v.trim() !== '')
                    r[col] = t === 's' ? shared[Number(v)] : t === 'inlineStr' || t === 'str' ? v : Number(v);
            }
            if (Object.keys(r).length)
                rows[n] = r;
        }
        check(!sheets.has(s.getAttribute('name')));
        sheets.set(s.getAttribute('name'), rows);
    }
    return sheets;
}
