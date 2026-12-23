/* Fetches the office model and reports real progress (0 to 1). */
window.loadRoomModel = async function (onProgress) {
    // Hosts compress the model in transit, so Content-Length is not the unpacked size.
    const size = 9506012;
    const response = await fetch('home_office.glb');
    if (!response.ok) throw new Error(`home_office.glb: ${response.status}`);
    const reader = response.body.getReader(), chunks = [];
    let received = 0;
    for (;;) {
        const {done, value} = await reader.read();
        if (done) break;
        chunks.push(value);
        received += value.length;
        onProgress(Math.min(1, received / size));
    }
    const buffer = await new Blob(chunks).arrayBuffer();
    return new Promise((resolve, reject) => new THREE.GLTFLoader().parse(buffer, './', resolve, reject));
};
