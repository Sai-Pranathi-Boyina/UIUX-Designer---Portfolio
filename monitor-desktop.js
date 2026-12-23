// macOS desktop around the projects. From across the room its window shows the work itself.
const monitorApp = { progress: 0, tween: null };
const figmaPreview = { x: 210, y: 66, w: 1500, h: 900 };
const monitorShowcase = { index: 0, changedAt: 0 };
// One repaint per slide: a fade would redraw this large canvas many times over.
function updateMonitorShowcase(now) {
    if (currentSection !== 0 || monitorApp.progress || monitorApp.tween || !monitorCtx || !roomTouchpointsReady) { monitorShowcase.changedAt = now; return; }
    if (now - monitorShowcase.changedAt < 5000 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    monitorShowcase.changedAt = now;
    monitorShowcase.index = (monitorShowcase.index + 1) % projectsData.length;
    drawMonitorScreen(false);
}

function desktopFigmaIcon(ctx, x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 30, size / 30);
    [['#f24e1e',5,0,[5,0,0,5]],['#ff7262',15,0,[0,5,5,0]],['#a259ff',5,10,[5,0,0,5]],['#1abcfe',15,10,5],['#0acf83',5,20,[0,0,5,5]]].forEach(([color,a,b,radius]) => {
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.roundRect(a,b,10,10,radius); ctx.fill();
    });
    ctx.restore();
}

function monitorDesktopTarget(x, y) {
    return (x >= figmaPreview.x && x <= figmaPreview.x + figmaPreview.w && y >= figmaPreview.y && y <= figmaPreview.y + figmaPreview.h)
        || (x >= 1298 && x <= 1348 && y >= 1014 && y <= 1066);
}

function setMonitorApp(open, immediate = false) {
    if (monitorApp.tween) monitorApp.tween.stop();
    monitorApp.tween = null;
    const finish = () => { monitorApp.tween = null; drawMonitorScreen(false); };
    if (immediate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        monitorApp.progress = open ? 1 : 0;
        finish();
        return;
    }
    monitorApp.tween = new TWEEN.Tween(monitorApp)
        .to({ progress: open ? 1 : 0 }, 850)
        .easing(TWEEN.Easing.Cubic.InOut)
        .onUpdate(() => drawMonitorScreen(false))
        .onComplete(finish).start();
    drawMonitorScreen(false);
}

function drawMonitorScreen(rebuild = true) {
    if (!monitorCtx || !monitorWorkspaceCtx) return;
    if (rebuild) drawProjectWorkspace();
    const ctx = monitorCtx;
    const p = monitorApp.progress;
    ctx.save(); ctx.setTransform(monitorScale,0,0,monitorScale,0,0);
    ctx.fillStyle = '#326653'; ctx.fillRect(0,0,1920,1080);
    if (monitorWallpaper.complete && monitorWallpaper.naturalWidth) {
        const scale = Math.max(1920 / monitorWallpaper.naturalWidth,1080 / monitorWallpaper.naturalHeight);
        const w = monitorWallpaper.naturalWidth * scale, h = monitorWallpaper.naturalHeight * scale;
        ctx.drawImage(monitorWallpaper,(1920-w)/2,(1080-h)/2,w,h);
    }
    // The supplied image already contains the complete desktop chrome.
    // Replace one dock tile with a live Figma launcher, aligned to the screenshot.
    ctx.fillStyle = '#25262a';
    ctx.beginPath(); ctx.roundRect(1298,1016,50,48,11); ctx.fill();
    desktopFigmaIcon(ctx,1307,1021,36);
    // Restore the small Figma window into its full-size interactive workspace.
    const x = figmaPreview.x * (1-p), y = figmaPreview.y * (1-p);
    const w = figmaPreview.w + (1920-figmaPreview.w)*p;
    const h = figmaPreview.h + (1080-figmaPreview.h)*p;
    const titleHeight = 40*(1-p), radius = 14*(1-p);
    ctx.save();
    ctx.shadowColor='rgba(0,12,26,.4)';ctx.shadowBlur=38*(1-p);ctx.shadowOffsetY=16*(1-p);
    ctx.fillStyle='#24252b';ctx.beginPath();ctx.roundRect(x,y,w,h,radius);ctx.fill();
    ctx.shadowColor='transparent';ctx.clip();
    const showcase = projectsData[monitorShowcase.index];
    if (p < 1) drawCover(ctx,showcase,x,y+titleHeight,w,h-titleHeight);
    if (p > 0) { ctx.globalAlpha=Math.min(1,p*2);ctx.drawImage(monitorWorkspaceCanvas,x,y+titleHeight,w,h-titleHeight);ctx.globalAlpha=1; }
    if (p < 1) {
        ctx.fillStyle='#292a30';ctx.fillRect(x,y,w,titleHeight);
        ctx.globalAlpha=1-p;
        ['#ff6058','#ffbd2e','#28c840'].forEach((c,i)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x+20+i*20,y+20,5,0,Math.PI*2);ctx.fill();});
        desktopFigmaIcon(ctx,x+90,y+9,22);
        ctx.fillStyle='#eee';ctx.font='500 15px -apple-system, sans-serif';ctx.textAlign='left';ctx.textBaseline='middle';
        ctx.fillText(`Pranathi’s projects: ${showcase.title}`,x+121,y+20);
        ctx.textAlign='right';ctx.fillStyle='#bfc5cd';ctx.fillText('Click to open',x+w-18,y+20);
    }
    ctx.restore();
    if (p === 1) {
        ctx.fillStyle='#25252f';ctx.beginPath();ctx.roundRect(1828,16,64,64,16);ctx.fill();
        ctx.strokeStyle='#ffbd2e';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(1848,48);ctx.lineTo(1872,48);ctx.stroke();
    }
    ctx.restore();
    if (monitorTexture) monitorTexture.needsUpdate=true;
}

const BEHANCE_PROFILE_URL = "https://www.behance.net/saipraboyina2";
