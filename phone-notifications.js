/* iOS-style notification glass for the Contact phone: contact cards and the two
   round shortcuts. Sizes are in the phone canvas's 720-wide units. */
(() => {
    let blurred = null;

    // Corners that ease into the sides, like Apple's, instead of plain arcs.
    function smoothRect(ctx, x, y, w, h, r) {
        const reach = Math.min(r*1.28, w/2, h/2), k = reach*.3, X = x+w, Y = y+h;
        ctx.beginPath();
        ctx.moveTo(x+reach,y); ctx.lineTo(X-reach,y);
        ctx.bezierCurveTo(X-k,y,X,y+k,X,y+reach); ctx.lineTo(X,Y-reach);
        ctx.bezierCurveTo(X,Y-k,X-k,Y,X-reach,Y); ctx.lineTo(x+reach,Y);
        ctx.bezierCurveTo(x+k,Y,x,Y-k,x,Y-reach); ctx.lineTo(x,y+reach);
        ctx.bezierCurveTo(x,y+k,x+k,y,x+reach,y); ctx.closePath();
    }

    // Call once per redraw, before any glass.
    window.preparePhoneGlass = paintWallpaper => {
        blurred ||= Object.assign(document.createElement('canvas'), {width:360,height:720});
        let {w,h} = blurPhoneWallpaper(blurred, paintWallpaper, 3);
        // Enlarge in steps too: one big jump would turn the wallpaper's fine lines into dashes.
        const ctx = blurred.getContext('2d');
        ctx.globalCompositeOperation = 'copy';
        for (; w<360; w*=2, h*=2) ctx.drawImage(blurred,0,0,w,h,0,0,w*2,h*2);
    };

    function glass(ctx, trace, x, y, w, h) {
        ctx.save();
        trace(); ctx.clip();
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(blurred,0,0,720,1440);
        const veil = ctx.createLinearGradient(x,y,x+w,y+h);
        veil.addColorStop(0,'rgba(236,240,255,.24)');
        veil.addColorStop(.5,'rgba(226,232,255,.17)');
        veil.addColorStop(1,'rgba(236,240,255,.22)');
        ctx.fillStyle = veil; ctx.fillRect(x,y,w,h);
        // Light catches the upper-left and lower-right edges. Clipped, so only the inner half shows.
        const light = strength => {
            const rim = ctx.createLinearGradient(x,y,x+Math.min(w,h*2.2),y+h);
            rim.addColorStop(0,`rgba(255,255,255,${strength})`);
            rim.addColorStop(.45,`rgba(255,255,255,${strength*.4})`);
            rim.addColorStop(1,`rgba(255,255,255,${strength*.8})`);
            return rim;
        };
        trace();
        ctx.strokeStyle = light(.035);
        for (const width of [14,10.5,7.5,5]) { ctx.lineWidth = width; ctx.stroke(); }
        ctx.strokeStyle = light(.62); ctx.lineWidth = 3; ctx.stroke();
        ctx.restore();
    }

    window.drawPhoneGlassButton = (ctx, cx, cy, r) =>
        glass(ctx, () => { ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); }, cx-r, cy-r, r*2, r*2);

    // App icons, drawn in a 68 × 68 tile.
    const icons = {
        mail: {colors:['#5ac8fa','#0a64f5'], paint(ctx) {
            ctx.beginPath(); ctx.roundRect(11,18,46,32,6); ctx.fill();
            ctx.strokeStyle = '#2f86f6'; ctx.lineWidth = 2.4; ctx.lineJoin = ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(13,21); ctx.lineTo(30.5,36.5); ctx.quadraticCurveTo(34,39.3,37.5,36.5); ctx.lineTo(55,21);
            ctx.moveTo(13.5,47.5); ctx.lineTo(27,34); ctx.moveTo(54.5,47.5); ctx.lineTo(41,34); ctx.stroke();
        }},
        linkedin: {colors:['#1b86d8','#0a5fae'], paint(ctx) {
            ctx.beginPath(); ctx.arc(20,19.5,4.8,0,Math.PI*2); ctx.fill();
            ctx.fillRect(16,27.5,8,23.5);
            ctx.beginPath(); ctx.moveTo(29,27.5); ctx.lineTo(36.7,27.5); ctx.lineTo(36.7,31);
            ctx.bezierCurveTo(38.5,28.3,41,26.9,44.5,26.9); ctx.bezierCurveTo(51,26.9,53.5,31,53.5,37.6); ctx.lineTo(53.5,51);
            ctx.lineTo(45.5,51); ctx.lineTo(45.5,39); ctx.bezierCurveTo(45.5,35.6,44.3,33.8,41.6,33.8);
            ctx.bezierCurveTo(38.6,33.8,37,35.8,37,39.2); ctx.lineTo(37,51); ctx.lineTo(29,51); ctx.closePath(); ctx.fill();
        }},
        document: {colors:['#8fb59f','#4f7a64'], paint(ctx) {
            ctx.beginPath(); ctx.moveTo(24,12); ctx.lineTo(39,12); ctx.lineTo(51,24); ctx.lineTo(51,52);
            ctx.quadraticCurveTo(51,56,47,56); ctx.lineTo(21,56); ctx.quadraticCurveTo(17,56,17,52); ctx.lineTo(17,19);
            ctx.quadraticCurveTo(17,12,24,12); ctx.fill();
            ctx.fillStyle = '#b9d0c3'; ctx.beginPath(); ctx.moveTo(39,12); ctx.lineTo(39,24); ctx.lineTo(51,24); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#6f9682';
            for (const [y,w] of [[32,22],[39,22],[46,14]]) { ctx.beginPath(); ctx.roundRect(23,y,w,3,1.5); ctx.fill(); }
        }},
        behance: {colors:['#3b86ff','#0b4fe0'], paint(ctx, font) {
            ctx.font = `700 37px ${font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
            ctx.fillText('Bē',34,47);
        }}
    };

    window.drawPhoneNotification = (ctx, {x,y,w,h,icon,title,detail,note,font}) => {
        glass(ctx, () => smoothRect(ctx,x,y,w,h,36), x, y, w, h);
        const size = 68, left = x+25, app = icons[icon];
        ctx.save();
        ctx.translate(left,y+(h-size)/2);
        const tile = ctx.createLinearGradient(0,0,0,size);
        tile.addColorStop(0,app.colors[0]); tile.addColorStop(1,app.colors[1]);
        smoothRect(ctx,0,0,size,size,16); ctx.fillStyle = tile; ctx.fill();
        ctx.fillStyle = '#fff'; app.paint(ctx,font);
        ctx.restore();

        const textX = left+size+23, middle = y+h/2;
        ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
        ctx.fillStyle = '#fff'; ctx.font = `600 30px ${font}`; drawPortfolioText(ctx,title,textX,middle-7);
        ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.font = `400 28px ${font}`; drawPortfolioText(ctx,detail,textX,middle+29);
        ctx.textAlign = 'right'; ctx.fillStyle = 'rgba(240,243,255,.8)'; ctx.font = `400 24px ${font}`;
        drawPortfolioText(ctx,note,x+w-31,middle-8);
    };
})();
