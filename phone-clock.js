/* The iOS lock-screen clock on the Contact phone. Apple's font cannot be
   redistributed, so the numerals are outlines measured from lock-screen captures.
   Sizes are in the phone canvas's 720-wide units. */
(() => {
    const STEM = 40, BAR = 36.5;       // vertical strokes are slightly heavier than horizontal ones
    const DOT = STEM*1.15, CORNER = 3.4;
    const WIDTHS = {'0':151,'1':81,'2':142,'3':142,'4':161,'5':146,'6':151,'7':134,'8':147,'9':151};
    const MAX_WIDTH = 626;

    // Outline of one digit in a w × h box, for an even-odd fill.
    function digitPath(digit, w, h, bold) {
        const p = new Path2D(), s = STEM*bold, b = BAR*bold, c = w/2, k = .6;
        const ro = Math.min(w*.505, h*.2), ri = ro-b; // vertical radii of the outer and inner arches
        const top = h*.0075, foot = h-top;           // flat ends sit just inside the round ones
        const M = (x,y) => p.moveTo(x,y), L = (x,y) => p.lineTo(x,y), C = (...a) => p.bezierCurveTo(...a);
        const R = (x,y,nx,ny) => p.arcTo(x,y,nx,ny,CORNER); // rounded corner at x,y heading for nx,ny
        // A quarter turn from vertical to horizontal, and the reverse.
        const turnIn = (x0,y0,x1,y1) => C(x0,y0+(y1-y0)*k, x1-(x1-x0)*k,y1, x1,y1);
        const turnOut = (x0,y0,x1,y1) => C(x0+(x1-x0)*k,y0, x1,y1-(y1-y0)*k, x1,y1);
        const arch = (x0,x1,yEnd,yTip) => { const m=(x0+x1)/2; turnIn(x0,yEnd,m,yTip); turnOut(m,yTip,x1,yEnd); };
        const counter = (y0,y1) => {
            M(s,y0+ri); arch(s,w-s,y0+ri,y0); L(w-s,y1-ri); arch(w-s,s,y1-ri,y1); p.closePath();
        };
        const hookTop = h*.7085, hookEnd = h*.29;
        // Foot shared by 3, 5 and 9: round the bottom, up to the left-hand tip and back inside.
        const hook = left => {
            L(w,h-ro); arch(w,left,h-ro,h);
            L(left,hookTop+CORNER); R(left,hookTop,left+s,hookTop); R(left+s,hookTop,left+s,h-ro);
            L(left+s,h-ro); arch(left+s,w-s,h-ro,h-b);
        };

        if (digit === '0') {
            M(0,ro); arch(0,w,ro,0); L(w,h-ro); arch(w,0,h-ro,h); p.closePath(); counter(b,h-b);
        } else if (digit === '1') {
            const x = w-s;
            M(x,top); R(w,top,w,h); L(w,foot); L(x,foot); L(x,top+b*1.14);
            R(0,top+b*1.98,0,top+b*.93); R(0,top+b*.93,x,top); p.closePath();
        } else if (digit === '2') {
            const base = h+8; // low enough that no sliver of it shows above the petal
            M(0,ro); arch(0,w,ro,0); L(w,h*.25);
            C(w,h*.35,w*.86+h*.026,h*.43,w*.86,h*.5); L(s*1.12,base-b);
            R(w,base-b,w,base); R(w,base,0,base); L(0,base); L(0,base-b*1.25);
            L(w*.86-s*1.06,h*.47); C(w*.86-s*1.06+h*.029,h*.4,w-s,h*.33,w-s,h*.25);
            L(w-s,ro); arch(w-s,s,ro,b); R(s,hookEnd,0,hookEnd); R(0,hookEnd,0,ro); p.closePath();
        } else if (digit === '3') {
            const notch = h*.485, barTop = h*.4495, barFoot = barTop+b, x = w*.81, tip = w*.31;
            M(0,ro); arch(0,w,ro,0); L(w,notch-w*.31);
            C(w,notch-w*.14,w*.93,notch-w*.07,x,notch);
            C(w*.93,notch+w*.07,w,notch+w*.19,w,notch+w*.38);
            hook(0); L(w-s,barFoot+w*.28);
            C(w-s,barFoot+w*.1,w*.65,barFoot,w*.5,barFoot);
            R(tip,barFoot,tip,barTop); R(tip,barTop,w*.5,barTop); L(w*.5,barTop);
            C(w*.65,barTop,w-s,barTop-w*.08,w-s,barTop-w*.25);
            L(w-s,ro); arch(w-s,s,ro,b); R(s,hookEnd,0,hookEnd); R(0,hookEnd,0,ro); p.closePath();
        } else if (digit === '4') {
            const right = w*.846, left = right-s, y0 = h*.738, y1 = y0+b;
            M(w*.6,top); R(right,top,right,y0); L(right,y0); R(w,y0,w,y1); R(w,y1,right,y1); L(right,y1);
            L(right,foot); L(left,foot); L(left,y1); R(0,y1,0,y0); L(0,y0); R(w*.446,top,right,top); p.closePath();
            M(left,h*.111); L(left,y0); L(s*.97,y0); p.closePath();
        } else if (digit === '5') {
            const bowl = h*.365, stem = h*.58;
            M(s,top); R(w*.94,top,w*.94,top+b); R(w*.94,top+b,s,top+b); L(s,top+b); L(s,bowl+b*.62);
            C(s+w*.09,bowl+b*.2,w*.45,bowl,w*.55,bowl); turnOut(w*.55,bowl,w,bowl+ro);
            hook(0); L(w-s,bowl+ro); arch(w-s,s,bowl+ro,bowl+b);
            R(s,stem,0,stem); R(0,stem,0,top); R(0,top,s,top); p.closePath();
        } else if (digit === '7') {
            const joint = w*.664, lean = (w*.11-joint)/(h-b);
            M(c,top); R(w,top,w,top+b); L(w,top+b*1.08);
            L(w+lean*(foot-b*1.08)*.98,foot); L(joint+lean*(foot-b),foot); L(joint,top+b);
            R(0,top+b,0,top); R(0,top,c,top); p.closePath();
        } else if (digit === '8') {
            const waist = h*.485, d = w*.31, upperFoot = h*.4495;
            const side = (x,dir) => { // one side's waist, travelled down (1) or up (-1)
                const inset = x ? w*.81 : w*.19, near = x ? w*.93 : w*.07;
                C(x,waist-dir*w*.14,near,waist-dir*w*.07,inset,waist);
                C(near,waist+dir*w*.07,x,waist+dir*w*.14,x,waist+dir*d);
            };
            M(0,ro); arch(0,w,ro,0); L(w,waist-d); side(w,1); L(w,h-ro);
            arch(w,0,h-ro,h); L(0,waist+d); side(0,-1); p.closePath();
            counter(b,upperFoot); counter(upperFoot+b,h-b);
        } else if (digit === '9') {
            const bowl = h*.627, tip = w*.44;
            M(0,ro); arch(0,w,ro,0); hook(w*.02);
            L(w-s,bowl-b*.46); C(w-s-w*.08,bowl-b*.16,tip+w*.1,bowl,tip,bowl);
            turnOut(tip,bowl,0,bowl-ro); p.closePath(); counter(b,bowl-b);
        } else if (digit === '6') {
            const turned = new Path2D();
            turned.addPath(digitPath('9',w,h,bold), new DOMMatrix([-1,0,0,-1,w,h]));
            return turned;
        }
        return p;
    }

    const canvas = (w,h) => Object.assign(document.createElement('canvas'), {width:w,height:h});
    const HEIGHT = 456, INSET = 4; // the petal hides everything lower than this
    const layer = () => canvas(1440,HEIGHT*2);
    let layers = null;

    // Halving the wallpaper repeatedly and enlarging it again blurs it in every browser.
    // Leaves the result in the top-left w × h of a 360 × 720 canvas.
    window.blurPhoneWallpaper = (image, paintWallpaper, halvings) => {
        const ctx = image.getContext('2d');
        let w = 360, h = 720;
        ctx.setTransform(.5,0,0,.5,0,0);
        ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
        paintWallpaper(ctx);
        ctx.setTransform(1,0,0,1,0,0);
        ctx.globalCompositeOperation = 'copy';
        for (let i=0;i<halvings;i++) { ctx.drawImage(image,0,0,w,h,0,0,w/2,h/2); w /= 2; h /= 2; }
        ctx.globalCompositeOperation = 'source-over';
        return {w,h};
    };
    function frost(paintWallpaper) {
        const image = layers.frost, ctx = image.getContext('2d');
        const {w,h} = blurPhoneWallpaper(image,paintWallpaper,4);
        // Glass deepens the colours behind it, then lays a pale veil over them.
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .6;
        ctx.drawImage(image,0,0);
        ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
        ctx.fillStyle = 'rgba(255,255,255,.335)'; ctx.fillRect(0,0,w,h);
        return (target,dx=0,dy=0) => target.drawImage(image,0,0,w,h,dx,dy,720,1440);
    }

    function drawMask(ctx, top, height, date) {
        const chars = [...`${date.getHours()%12 || 12}:${String(date.getMinutes()).padStart(2,'0')}`];
        // Three digits have a fixed size. Four fill the width: slightly bolder when they
        // are narrow (11:37), closed up and squeezed when they are wide (12:48).
        const natural = chars.reduce((sum,c) => sum+(WIDTHS[c] || DOT), 0), gaps = chars.length-1;
        const bold = gaps === 4 ? Math.max(1, Math.min(1.2, (MAX_WIDTH-20*gaps)/natural)) : 1;
        const gap = Math.max(16, Math.min(25.5, (MAX_WIDTH-natural*bold)/gaps)), dot = DOT*bold;
        const squeeze = Math.min(1, (MAX_WIDTH-gap*gaps-dot)/((natural-DOT)*bold));
        const widths = chars.map(c => c === ':' ? dot : WIDTHS[c]*bold*squeeze);
        let x = 360-(widths.reduce((a,b) => a+b)+gap*gaps)/2;
        ctx.fillStyle = '#fff';
        chars.forEach((c,i) => {
            if (c === ':') {
                ctx.beginPath();
                for (const y of [.2896,.7073]) {
                    ctx.moveTo(x+dot,top+height*y);
                    ctx.arc(x+dot/2,top+height*y,dot/2,0,Math.PI*2);
                }
                ctx.fill();
            } else {
                ctx.save(); ctx.translate(x,top);
                ctx.fill(digitPath(c,widths[i],height,bold),'evenodd');
                ctx.restore();
            }
            x += widths[i]+gap;
        });
    }

    function renderGlass(place, lift, height, paintWallpaper, date) {
        const [mask,glass,edge] = [layers.mask,layers.glass,layers.edge].map(l => l.getContext('2d'));
        for (const c of [mask,glass,edge]) {
            c.setTransform(2,0,0,2,0,0); c.globalAlpha = 1;
            c.globalCompositeOperation = 'source-over'; c.clearRect(0,0,720,HEIGHT);
        }
        drawMask(mask,INSET,height,date);

        const paintFrost = frost(paintWallpaper);
        glass.imageSmoothingQuality = edge.imageSmoothingQuality = 'high';
        place(glass,layers.mask);
        glass.globalCompositeOperation = 'source-in'; paintFrost(glass,0,lift);
        glass.globalCompositeOperation = 'source-over';

        // The strip of each shape within (dx,dy) of one side, painted by `fill`.
        const strip = (dx,dy,alpha,fill) => {
            edge.globalCompositeOperation = 'copy'; place(edge,layers.mask);
            edge.globalCompositeOperation = 'destination-out'; place(edge,layers.mask,dx,dy);
            edge.globalCompositeOperation = 'source-in'; fill(edge);
            glass.globalAlpha = alpha; place(glass,layers.edge);
        };
        const white = c => { c.fillStyle = '#f3f2ff'; c.fillRect(0,0,720,HEIGHT); };
        // Refraction: towards the sides the glass bends in light from further inside.
        for (const side of [-1,1]) for (const depth of [10,8,6,4,2])
            strip(side*depth,0,.31,c => paintFrost(c,side*-30,lift));
        // Bevel: a soft glow, then a hairline that is brightest where the edge faces up or down.
        for (const side of [-1,1]) {
            for (const depth of [8,6.2,4.6,3.2,2]) strip(0,side*depth,.036,white);
            strip(side*.8,0,.24,white);
            strip(0,side*1.3,.9,white);
        }
        glass.globalAlpha = 1;
    }

    window.drawIOSLockClock = function(ctx, {top, height, paintWallpaper, date = new Date(), key = null}) {
        layers ||= {mask:layer(), glass:layer(), edge:layer(), frost:canvas(360,720)};
        const place = (target,source,dx=0,dy=0) => target.drawImage(source,dx,dy,720,HEIGHT);
        const lift = INSET-top; // wallpaper position within the layers
        // The glass is the costly part: keep it until the time or wallpaper (the key) changes.
        if (key === null || key !== layers.key) {
            renderGlass(place,lift,height,paintWallpaper,date);
            layers.key = key;
        }

        // A fine dark outline lifts the glass off the wallpaper.
        ctx.save();
        ctx.shadowColor = 'rgba(4,4,16,.75)'; ctx.shadowBlur = 5;
        place(ctx,layers.glass,0,-lift);
        ctx.restore();
    };
})();
