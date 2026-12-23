/* The room has 20 lights, but any one surface is reached by only a few. Skip the
   costly material maths for lights that add nothing: the picture is identical. */
(function() {
    const chunk='lights_fragment_begin', call='RE_Direct( directLight, geometry, material, reflectedLight );';
    // At night the key light is almost off, so phones skip its invisible shadow too.
    const faint=matchMedia('(max-width: 900px)').matches?'.3':'0.0';
    THREE.ShaderChunk[chunk]=THREE.ShaderChunk[chunk]
        .split(call).join('if ( directLight.color != vec3( 0.0 ) && dot( geometry.normal, directLight.direction ) > 0.0 ) '+call)
        .replace('directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap',
            `directLight.color *= receiveShadow && dot( directLight.color, vec3( 1.0 ) ) > ${faint} ? getShadow( directionalShadowMap`);
    if(faint==='0.0') return;
    // Phones: work out the small lamps' matte light directly (every lamp here uses
    // decay 2) and spend the full reflection maths on smooth surfaces only.
    THREE.ShaderChunk[chunk]=THREE.ShaderChunk[chunk].replace(
        /pointLight = pointLights\[ i \];[\s\S]*?(?=\s*}\s*#pragma unroll_loop_end)/,`
        pointLight = pointLights[ i ];
        directLight.direction = pointLight.position - geometry.position;
        lampReach = 1.0 - length( directLight.direction ) / pointLight.distance;
        if ( lampReach > 0.0 && dot( geometry.normal, directLight.direction ) > 0.0 ) {
            directLight.direction = normalize( directLight.direction );
            directLight.color = pointLight.color * ( lampReach * lampReach );
            directLight.visible = true;
            if ( material.specularRoughness > 0.55 ) reflectedLight.directDiffuse += dot( geometry.normal, directLight.direction ) * directLight.color * material.diffuseColor;
            else ${call}
        }`).replace('PointLight pointLight;','PointLight pointLight;\n\tfloat lampReach;');
})();
/* Bound GPU cost on slower devices; ?perf=1 adds a local diagnostic readout. */
window.createRoomPerformance = function(renderer, setQuality, slowFrame=32) {
    const diagnostics=new URLSearchParams(location.search).get('perf')==='1';
    let panel;
    if(diagnostics) {
        panel=document.createElement('output');
        panel.id='room-performance';
        panel.style.cssText='position:fixed;left:12px;bottom:12px;z-index:200;padding:10px 14px;border-radius:12px;background:#101820ed;color:#fff;font:12px/1.6 monospace;white-space:pre;pointer-events:none';
        document.body.append(panel);
    }
    const times=[], qualityTimes=[];
    let previous=0,lastReport=0,readyAt=0,lastQualityCheck=0,quality=1;
    document.addEventListener('visibilitychange',()=>{
        previous=0;qualityTimes.length=0;times.length=0;readyAt=0;
    });
    return {sample(now, ready=true, adapt=true) {
        if(!ready || document.hidden) {previous=0;return;}
        if(!readyAt) readyAt=now;
        if(!adapt) {qualityTimes.length=0;readyAt=now;}
        const interval=previous?now-previous:0;
        previous=now;
        if(interval>0 && interval<250) {
            if(panel) {times.push(interval);if(times.length>180)times.shift();}
            if(adapt && now-readyAt>4000) qualityTimes.push(interval);
        }
        // A sustained slow window lowers only the 3D framebuffer. HTML UI stays sharp.
        // Never react to loading, shader compilation, or a background-tab pause.
        if(setQuality && qualityTimes.length>=60 && now-lastQualityCheck>3000) {
            const sorted=qualityTimes.slice().sort((a,b)=>a-b);
            if(sorted[Math.floor(sorted.length*.75)]>slowFrame && quality>.65) {
                quality=Math.max(.65,quality*.85);
                setQuality(quality);
            }
            qualityTimes.length=0;lastQualityCheck=now;
        }
        if(!panel || now-lastReport<1000 || !times.length) return;
        lastReport=now;
        const sorted=times.slice().sort((a,b)=>a-b);
        const average=times.reduce((a,b)=>a+b,0)/times.length;
        panel.textContent=`${(1000/average).toFixed(0)} fps · p95 ${sorted[Math.floor(sorted.length*.95)].toFixed(1)} ms\n${renderer.info.render.calls} draws · ${renderer.info.render.triangles.toLocaleString()} triangles\n${renderer.domElement.width} × ${renderer.domElement.height} · DPR ${renderer.getPixelRatio().toFixed(2)}`;
    }};
};
