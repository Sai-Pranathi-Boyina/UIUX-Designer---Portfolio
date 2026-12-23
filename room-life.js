/* Small signs of life: Pranathi looks up and greets visitors, her gaze follows the
   cursor, her coffee steams, and dust drifts through the lamplight. */
window.createRoomLife = function ({ THREE, scene, findNode, camera, atHome, reduced }) {
    // ---- Head: an extra turn on top of the model's own idle movement
    const head = findNode('CTRL | Head movement');
    const smile = findNode('Face | small gentle smile') || findNode('rounded cheeks and tapered jaw');
    const up = new THREE.Vector3(0, 1, 0), headAt = new THREE.Vector3(), crown = new THREE.Vector3();
    const forward = new THREE.Vector3(1, 0, 0);
    if (head) {
        head.updateWorldMatrix(true, true);
        const box = new THREE.Box3().setFromObject(head);
        box.getCenter(headAt);
        crown.set(headAt.x, box.max.y, headAt.z);
        const face = findNode('central pointed bang') || smile;
        const centre = new THREE.Box3().setFromObject(findNode('rounded cheeks and tapered jaw')).getCenter(new THREE.Vector3());
        // The catchlights sit on the eyes, so they show which way the face points.
        const eyes = ['L', 'R'].map(side => findNode(`Eyes | ${side} catchlight 0`)).filter(Boolean)
            .map(node => new THREE.Box3().setFromObject(node).getCenter(new THREE.Vector3()));
        const front = eyes.length === 2 ? eyes[0].add(eyes[1]).multiplyScalar(.5) : new THREE.Box3().setFromObject(face).getCenter(new THREE.Vector3());
        forward.copy(front).sub(centre).setY(0).normalize();
    }
    const pointer = new THREE.Vector2();
    let pointerWeight = 0, lastPointer = -Infinity, greetUntil = 0, yaw = 0, pitch = 0, clock = 0;
    addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse') return;
        pointer.set(event.clientX / innerWidth * 2 - 1, 1 - event.clientY / innerHeight * 2);
        lastPointer = clock;
    }, { passive: true });
    const aim = new THREE.Vector3(), side = new THREE.Vector3(), turn = new THREE.Quaternion(), tilt = new THREE.Quaternion();
    const parentWorld = new THREE.Quaternion(), inverse = new THREE.Quaternion();
    function updateHead(delta) {
        if (!head) return;
        const greeting = clock < greetUntil;
        const following = !reduced.matches && atHome() && clock - lastPointer < 2.5;
        pointerWeight += ((following ? 1 : 0) - pointerWeight) * (1 - Math.exp(-3 * delta));
        let goalYaw = 0, goalPitch = 0;
        if (greeting || pointerWeight > .01) {
            // Look at the visitor, or at the cursor's place between them and the room.
            side.set(1, 0, 0).applyQuaternion(camera.quaternion);
            aim.copy(camera.position);
            if (!greeting) aim.addScaledVector(side, pointer.x * 7).addScaledVector(up, pointer.y * 3.5);
            aim.sub(headAt);
            const level = Math.hypot(aim.x, aim.z);
            const angle = Math.atan2(forward.z * aim.x - forward.x * aim.z, forward.x * aim.x + forward.z * aim.z);
            const weight = greeting ? 1 : pointerWeight;
            goalYaw = THREE.MathUtils.clamp(angle, -.85, .85) * weight * (greeting ? 1 : .7);
            goalPitch = THREE.MathUtils.clamp(Math.atan2(aim.y, level), -.28, .28) * weight;
        }
        const ease = 1 - Math.exp(-4.5 * delta);
        yaw += (goalYaw - yaw) * ease;
        pitch += (goalPitch - pitch) * ease;
        if (Math.abs(yaw) + Math.abs(pitch) < .0005) return;
        head.parent.getWorldQuaternion(parentWorld);
        inverse.copy(parentWorld).invert();
        side.crossVectors(forward, up).normalize();
        turn.setFromAxisAngle(up, yaw).multiply(tilt.setFromAxisAngle(side, pitch));
        head.quaternion.premultiply(parentWorld).premultiply(turn).premultiply(inverse);
    }

    // ---- Coffee steam and lamplit dust
    const puff = document.createElement('canvas');
    puff.width = puff.height = 64;
    const paint = puff.getContext('2d'), glow = paint.createRadialGradient(32, 32, 0, 32, 32, 32);
    glow.addColorStop(0, 'rgba(255,255,255,1)'); glow.addColorStop(.4, 'rgba(255,255,255,.45)'); glow.addColorStop(1, 'rgba(255,255,255,0)');
    paint.fillStyle = glow; paint.fillRect(0, 0, 64, 64);
    const soft = new THREE.CanvasTexture(puff);
    const steam = [], group = new THREE.Group();
    group.name = 'Room life';
    scene.add(group);
    const mug = findNode('coffee') || findNode('mug');
    if (mug) {
        const box = new THREE.Box3().setFromObject(mug), centre = box.getCenter(new THREE.Vector3());
        for (let i = 0; i < 7; i++) {
            const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, transparent: true, opacity: 0, depthWrite: false, color: 0xfff4e4 }));
            sprite.raycast = () => {};
            sprite.userData = { phase: i / 7, origin: new THREE.Vector3(centre.x, box.max.y, centre.z) };
            group.add(sprite); steam.push(sprite);
        }
    }
    const lamp = scene.getObjectByName('Warm desk lamp');
    let dust = null;
    if (lamp) {
        const count = 70, spots = new Float32Array(count * 3), seeds = [];
        const at = lamp.getWorldPosition(new THREE.Vector3());
        for (let i = 0; i < count; i++) seeds.push([at.x - 1.9 + Math.random() * 2.1, at.y + Math.random() * 1.5, at.z - 1.5 * Math.random(), Math.random() * 6.28]);
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(spots, 3));
        dust = new THREE.Points(geometry, new THREE.PointsMaterial({ map: soft, size: .022, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffdca6 }));
        dust.frustumCulled = false; dust.raycast = () => {}; dust.userData.seeds = seeds;
        group.add(dust);
    }
    function updateAir() {
        group.visible = atHome() && !reduced.matches;
        if (!group.visible) return;
        const night = document.body.dataset.roomMode === 'night';
        steam.forEach(sprite => {
            const { phase, origin } = sprite.userData, life = (clock * .16 + phase) % 1;
            sprite.position.set(origin.x + Math.sin(clock * .8 + phase * 9) * .022 * life, origin.y + life * .34, origin.z + Math.cos(clock * .6 + phase * 7) * .022 * life);
            sprite.scale.setScalar(.05 + life * .11);
            sprite.material.opacity = Math.sin(Math.PI * life) * (night ? .17 : .3);
        });
        if (!dust) return;
        dust.material.opacity += ((night ? .5 : 0) - dust.material.opacity) * .05;
        const position = dust.geometry.attributes.position;
        dust.userData.seeds.forEach(([x, y, z, seed], i) => position.setXYZ(i,
            x + Math.sin(clock * .13 + seed) * .16, y + Math.sin(clock * .1 + seed * 2) * .14, z + Math.cos(clock * .11 + seed) * .16));
        position.needsUpdate = true;
    }

    // ---- Speech
    const bubble = document.createElement('p');
    bubble.id = 'room-bubble'; bubble.setAttribute('role', 'status');
    document.body.append(bubble);
    const lines = ['Hi, I’m Pranathi. Welcome to my room!', 'My projects are on the big monitor.', 'My work badges hang on the board.', 'Try the lamp, or the pear up on the shelf.', 'My phone is on the desk. Say hello!'];
    let next = 0;
    function greet(seconds = 4.5) {
        bubble.textContent = lines[next++ % lines.length];
        greetUntil = clock + seconds;
    }
    // Arrival: hello first, then point out the work and name every door.
    function welcome() {
        greet();
        setTimeout(() => {
            if (!atHome()) return;
            greet(5);
            const doors = document.getElementById('room-touchpoints');
            doors.classList.add('named');
            setTimeout(() => doors.classList.remove('named'), 7000);
        }, 5200);
    }
    const mark = new THREE.Vector3();
    function updateBubble(view) {
        const shown = clock < greetUntil && atHome();
        bubble.classList.toggle('shown', shown);
        if (!shown) return;
        mark.copy(crown).project(view);
        const half = bubble.offsetWidth / 2 + 12;
        const x = (mark.x + 1) * innerWidth / 2;
        bubble.style.left = `${Math.min(innerWidth - half, Math.max(half, x))}px`;
        // Never tuck under the menu.
        bubble.style.top = `${Math.max(bubble.offsetHeight + 78, (1 - mark.y) * innerHeight / 2 - 14)}px`;
    }
    const girl = findNode('Character | Seated Girl');
    return {
        greet, welcome,
        owns(object) { for (let node = object; node; node = node.parent) if (node === girl) return true; return false; },
        update(delta) { clock += delta; updateHead(delta); updateAir(); },
        updateOverlay: updateBubble
    };
};
