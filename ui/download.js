'use strict';
async function downloadWorkbook(z, name) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(await z.generateAsync({ type: 'blob' }));
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
