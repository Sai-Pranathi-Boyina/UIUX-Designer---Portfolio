/* Fetches the office model with real progress. The .gz is a lossless copy of
   home_office.glb (`gzip -9 -n -k home_office.glb`), about a fifth of its size. */
window.loadRoomModel = async function (onProgress) {
    async function download(url, expected) {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`${url}: ${response.status}`);
        const reader = response.body.getReader(), chunks = [];
        let received = 0;
        for (;;) {
            const {done, value} = await reader.read();
            if (done) break;
            chunks.push(value);
            received += value.length;
            onProgress(Math.min(1, received / expected));
        }
        return new Blob(chunks);
    }
    async function read() {
        if (typeof DecompressionStream === 'function') {
            try {
                const packed = await download('home_office.glb.gz', 2110604);
                // Some hosts unpack .gz files in transit, so look at the bytes.
                const [a, b] = new Uint8Array(await packed.slice(0, 2).arrayBuffer());
                if (a !== 0x1f || b !== 0x8b) return packed.arrayBuffer();
                return await new Response(packed.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
            } catch (error) {
                console.warn('Compressed room unavailable, loading the original.', error);
            }
        }
        return (await download('home_office.glb', 9506012)).arrayBuffer();
    }
    const buffer = await read();
    return new Promise((resolve, reject) => new THREE.GLTFLoader().parse(buffer, './', resolve, reject));
};
