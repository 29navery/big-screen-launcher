const { parentPort, workerData } = require('node:worker_threads');
const unrar = require('node-unrar-js');

const { archivePath, destFolder } = workerData;

async function extract() {
    const extractor = await unrar.createExtractorFromFile({
        filepath: archivePath,
        targetPath: destFolder
    });
    const extracted = extractor.extract({ files: () => true });

    for (const fileData of extracted.files) {
        console.log(`Extracted: ${fileData.fileHeader.name}`);
    }
}

extract()
    .then(() => parentPort.postMessage({ success: true }))
    .catch(error => parentPort.postMessage({
        success: false,
        error: error.message
    }));