'use strict';
function reportFilename(sheet, period) {
    const title = sheet.replaceAll('&', ' and ').replace(/[^a-zA-Z0-9]+/g, ' ').trim();
    return (title + ' ' + period).split(/ +/).map(word => word[0].toUpperCase() + word.slice(1)).join('_') + '.xlsx';
}
function createExporter(zip, download) {
    return async function exportSheet({ source, sheet, fill }, report) {
        const archive = await zip.loadAsync(source, { base64: true });
        const workbook = new DOMParser().parseFromString(await archive.file('xl/workbook.xml').async('string'), 'application/xml');
        const target = [...workbook.getElementsByTagNameNS('*', 'sheet')].find(node => node.getAttribute('name') === sheet);
        check(target, 'Report sheet missing from template.');
        const id = target.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
        const rels = new DOMParser().parseFromString(await archive.file('xl/_rels/workbook.xml.rels').async('string'), 'application/xml');
        const rel = [...rels.getElementsByTagNameNS('*', 'Relationship')].find(node => node.getAttribute('Id') === id);
        const location = rel.getAttribute('Target');
        const path = location.startsWith('/') ? location.slice(1) : 'xl/' + location;
        const xml = await archive.file(path).async('string');
        archive.file(path, fill(xml, report));
        return download(archive, reportFilename(target.getAttribute('name'), report.period));
    };
}
