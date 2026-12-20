'use strict';
function bindImports(processFiles) {
    let busy = false;
    async function run(files) {
        if (busy || !$('report').hidden)
            return;
        busy = true;
        $('message').hidden = true;
        try {
            check(files.length === 3, 'Select all three workbooks together.');
            await processFiles([...files]);
        }
        catch (e) {
            error(e.message || 'Could not read these workbooks.');
        }
        finally {
            busy = false;
            $('files').value = '';
        }
    }
    $('choose').onclick = () => $('files').click();
    $('files').onchange = e => run(e.target.files);
    $('clear').onclick = () => location.reload();
    document.ondragover = e => { e.preventDefault(); $('drop').classList.add('over'); };
    document.ondragleave = () => $('drop').classList.remove('over');
    document.ondrop = e => { e.preventDefault(); document.ondragleave(); run(e.dataTransfer.files); };
}
