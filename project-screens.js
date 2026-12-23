/* The work on the monitor. One list drives the order, names, pages, bottom bar and
   phone panel. Each project has its own colours and one to three pages:
   overview, merge (many sources into one app), feeds, notes, or a full screen. */
const projectsData = [
    {
        id: 'ultramind', title: 'UltraMind', short: 'UltraMind', subtitle: 'iOS app and website',
        theme: { bg: '#42039a', ink: '#ffffff', soft: '#e3d3ff', accent: '#ffffff', on: '#42039a', panel: '#5a1fb4' },
        image: 'ultramind', ratio: 1.45, link: 'https://ultramind.life', cta: 'Visit website',
        desc: 'Product design from the ground up, for an iOS app that tracks emotions and cognitive patterns.',
        facts: [['Role', 'Product Designer'], ['Dates', 'Apr 2024 – Oct 2026'], ['Tools', 'Figma, Figma AI, Claude Design, Adobe']],
        pages: [
            { type: 'overview', name: 'Overview' },
            { type: 'notes', name: 'How I worked', notes: [
                ['Defined the product', 'User flows and wireframes first, then high-fidelity interfaces, widgets and interactive prototypes.'],
                ['Aligned the direction', 'Led design discussions with CTOs and CEOs, balancing user needs, requirements and feasibility.'],
                ['Stayed through the build', 'Reviewed designs with engineering and resolved issues until the product matched the intent.']] },
            { type: 'screen', name: 'Website', image: 'ultramind', live: 'https://ultramind.life' }
        ]
    },
    {
        id: 'campus-connect', title: 'Campus Connect', short: 'Campus Connect', subtitle: 'College app',
        theme: { bg: '#f8f7f3', ink: '#35291e', soft: '#5d5145', accent: '#00501f', on: '#ffffff', panel: '#e6ecdd' },
        image: 'campus-connect', ratio: 1.273, link: 'https://www.behance.net/gallery/257994833/Campus-Connect-College-Management-App-UIUX', cta: 'Behance case study',
        desc: 'Fees, syllabus, results and past papers, each within two taps of Home.',
        facts: [['Role', 'Solo UI/UX designer'], ['Year', '2023'], ['Tool', 'Figma']],
        pages: [
            { type: 'overview', name: 'Overview' },
            { type: 'merge', name: 'The problem', lead: 'College information was scattered. Students spent time asking around, and still missed updates.',
              from: ['Notice boards', 'Office counters', 'PDFs', 'Group chats'], into: 'One app', to: ['Fee dues by year', 'Syllabus', 'Semester results', 'Previous papers'] },
            { type: 'notes', name: 'How I worked', notes: [
                ['Framed the problem', '4W+H problem framing, user roles, journey mapping and competitive analysis.'],
                ['Structured the app', 'Information architecture, then flows for sign-in, fees, results, syllabus and papers.'],
                ['Built the system', 'A Paper, Ink, Forest and Gilt palette, with error, empty and help states designed in.']] }
        ]
    },
    {
        id: 'mental-health', title: 'Mood & Mind Insights', short: 'Mood & Mind', subtitle: 'Android dashboard',
        theme: { bg: '#14301a', ink: '#f6f7ec', soft: '#cfdcc4', accent: '#f4b9c4', on: '#3b0f1a', panel: '#234a2b' },
        image: 'mental-health', ratio: 1.278, link: 'https://www.behance.net/gallery/258423315/Mood-Mind-Insights-Dashboard-Mobile-UI-Design', cta: 'Behance case study',
        desc: 'One toggle switches the whole feed between two sides of your day: logical activity and creative wellbeing.',
        facts: [['Role', 'UI design'], ['Platform', 'Android'], ['Tool', 'Figma']],
        pages: [
            { type: 'overview', name: 'Overview' },
            { type: 'feeds', name: 'Two feeds', feeds: [
                { title: 'Left brain', text: 'Focus, organisation and learning, as measurable insights.', bg: '#fbdde6', cards: [['mood-focus', 152, 0, 566, 470, 'Focus Time card with a weekly bar chart']] },
                { title: 'Right brain', text: 'Mood, creativity, music and surroundings, visualised.', bg: '#dfe9c3', cards: [
                    ['mood-creative', 118, 0, 330, 274, 'Creative Time card with a weekly bar chart'], ['mood-music', 478, 0, 268, 274, 'Music Insights card with a ring chart'], ['mood-mood', 180, 296, 500, 217, 'Emotional Pulse card with heart rate and sleep bars']] }] },
            { type: 'notes', name: 'Design decisions', notes: [
                ['One visual language', 'Eleven cards and six chart types that read as one family.'],
                ['Calm by default', 'Rounded charts and a pastel palette keep personal data approachable.'],
                ['Mood without colour alone', 'Expression, colour and label work together, so nothing relies on colour alone.']] }
        ]
    },
    {
        id: 'svelty-crm', title: 'Svelty CRM', short: 'Svelty CRM', subtitle: 'Team workflow platform',
        theme: { bg: '#1b0f08', ink: '#fff4ec', soft: '#e9cdb9', accent: '#ff7a1f', on: '#1b0d03', panel: '#3a2114' },
        image: 'svelty-crm', ratio: 1.838, link: 'https://crm.svelty.in', cta: 'Open the CRM',
        desc: 'The platform Svelty’s team uses to manage roles, responsibilities, tasks and workflows.',
        facts: [['Role', 'Design and development'], ['Tools', 'Figma, Claude Design']],
        pages: [{ type: 'overview', name: 'Overview' }, { type: 'screen', name: 'Dashboard', image: 'svelty-crm' }]
    },
    {
        id: 'svelty-website', title: 'Svelty Website', short: 'Svelty website', subtitle: 'Marketing agency site',
        theme: { bg: '#1b0f08', ink: '#fff4ec', soft: '#e9cdb9', accent: '#ff7a1f', on: '#1b0d03', panel: '#3a2114' },
        image: 'svelty-website', ratio: 1.836, link: 'https://svelty.in', cta: 'Visit website',
        desc: 'A marketing agency’s website, made to capture attention and encourage more conversions.',
        facts: [['Role', 'Design and development'], ['Tools', 'Figma, Claude Design']],
        pages: [{ type: 'overview', name: 'Overview' }, { type: 'screen', name: 'Home page', image: 'svelty-website' }]
    },
    {
        id: 'cms-websites', title: 'CMS Websites', short: 'CMS websites', subtitle: 'College fest and jewellery shop',
        theme: { bg: '#cfe4e3', ink: '#10292c', soft: '#31494b', accent: '#10292c', on: '#ffffff', panel: '#b5d3d2' },
        image: 'vibrantvista', ratio: 1.3, link: 'https://brau-vibrantvista2k24.42web.io', cta: 'Visit VibrantVista',
        desc: 'Two websites with clear content that their owners can manage themselves: a college festival and a jewellery shop.',
        facts: [['Role', 'Design and development'], ['Tools', 'WordPress, Figma']],
        pages: [
            { type: 'overview', name: 'Overview' },
            { type: 'screen', name: 'VibrantVista', image: 'vibrantvista' },
            { type: 'screen', name: 'Ditya Jewellery', image: 'dityajewellery', link: 'https://dityajewellery.great-site.net', cta: 'Visit Ditya Jewellery' }
        ]
    }
];

let activeProjectSlug = '', activeProjectPage = 0;
const activeProject = () => projectsData.find(project => project.id === activeProjectSlug);

// Images arriving together share one repaint.
let monitorRepaint = 0;
function queueMonitorRepaint() {
    if (typeof monitorCtx === 'undefined' || !monitorCtx || monitorRepaint) return;
    monitorRepaint = setTimeout(() => { monitorRepaint = 0; drawMonitorScreen(); }, 120);
}
function monitorImage(src) {
    const image = new Image();
    image.onload = queueMonitorRepaint;
    image.src = src;
    return image;
}
const monitorImages = {
    'ultramind': monitorImage('ultramind_website_preview.webp'),
    'campus-connect': monitorImage('campus_connect_behance_cover.webp'),
    'mental-health': monitorImage('mental_health_behance_cover.webp'),
    'svelty-crm': monitorImage('svelty_crm_preview.webp'),
    'svelty-website': monitorImage('svelty_home_screen.webp'),
    'vibrantvista': monitorImage('vibrantvista_preview.webp'),
    'dityajewellery': monitorImage('dityajewellery_preview.webp'),
    'mood-focus': monitorImage('mood-focus.webp'), 'mood-creative': monitorImage('mood-creative.webp'),
    'mood-music': monitorImage('mood-music.webp'), 'mood-mood': monitorImage('mood-mood.webp')
};
const monitorWallpaper = monitorImage('desktop-reference.jpg');

// ---------------- Drawing, in a 1920 by 1080 space ----------------
let projectHits = [];
const projectHitAt = (x, y) => projectHits.find(hit => x >= hit.x && x <= hit.x + hit.w && y >= hit.y && y <= hit.y + hit.h);
const screenFont = (ctx, size, weight = 500) => { ctx.font = `${weight} ${size}px "Montserrat", sans-serif`; };

// The whole image, never cropped, centred in the box. Returns where it landed.
function drawWhole(ctx, name, x, y, w, h, radius = 0) {
    const image = monitorImages[name];
    if (!image.complete || !image.naturalWidth) return null;
    const scale = Math.min(w / image.naturalWidth, h / image.naturalHeight);
    const box = { w: image.naturalWidth * scale, h: image.naturalHeight * scale };
    box.x = x + (w - box.w) / 2; box.y = y + (h - box.h) / 2;
    ctx.save(); ctx.beginPath(); ctx.roundRect(box.x, box.y, box.w, box.h, radius); ctx.clip();
    ctx.drawImage(image, box.x, box.y, box.w, box.h);
    ctx.restore();
    return box;
}

function drawCover(ctx, project, x, y, w, h, radius = 0) {
    ctx.save();
    ctx.beginPath(); ctx.roundRect(x, y, w, h, radius); ctx.clip();
    ctx.fillStyle = { 'campus-connect': '#f8f7f3', 'mental-health': '#1d3518', 'svelty-website': '#050302', 'svelty-crm': '#101012' }[project.id] || project.theme.panel;
    ctx.fillRect(x, y, w, h);
    if (project.id === 'ultramind') {
        const glow = ctx.createRadialGradient(x + w * .75, y + h * .2, 0, x + w * .75, y + h * .2, w * .7);
        glow.addColorStop(0, '#9a5cf5'); glow.addColorStop(1, '#5316ad');
        ctx.fillStyle = glow; ctx.fillRect(x, y, w, h);
        ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
        screenFont(ctx, h * .15, 800); ctx.fillText('UltraMind', x + w * .08, y + h * .21);
        screenFont(ctx, h * .058, 600); ctx.fillText('iOS app, widgets and website', x + w * .083, y + h * .31);
        // The site rises from the lower edge, its headline in full view.
        const image = monitorImages.ultramind;
        if (image.naturalWidth) {
            const iw = w * .84, ih = iw * image.naturalHeight / image.naturalWidth;
            ctx.beginPath(); ctx.roundRect(x + w * .08, y + h * .4, iw, ih, h * .03); ctx.clip();
            ctx.drawImage(image, x + w * .08, y + h * .4, iw, ih);
        }
    } else if (project.id === 'cms-websites') {
        drawWhole(ctx, 'vibrantvista', x + w * .05, y + h * .07, w * .62, h * .62, h * .025);
        drawWhole(ctx, 'dityajewellery', x + w * .33, y + h * .33, w * .62, h * .62, h * .025);
    } else drawWhole(ctx, project.image, x, y, w, h);
    ctx.restore();
}

function drawPill(ctx, label, x, y, colors, action, right = false) {
    screenFont(ctx, 26, 700);
    const w = Math.ceil(ctx.measureText(label).width) + 52, h = 60;
    if (right) x -= w;
    if (colors.bg) { ctx.fillStyle = colors.bg; ctx.beginPath(); ctx.roundRect(x, y, w, h, 30); ctx.fill(); }
    ctx.fillStyle = colors.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(label, x + w / 2, y + h / 2 + 1);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    projectHits.push({ x, y, w, h, action });
    return w;
}

const projectPages = {
    overview(ctx, project) {
        const { theme, ratio } = project;
        const w = Math.min(1040, 850 * ratio), h = w / ratio;
        drawCover(ctx, project, 1848 - w, 130 + (870 - h) / 2, w, h, 24);
        const width = 1848 - w - 72 - 72;
        ctx.fillStyle = theme.ink; screenFont(ctx, 84, 800);
        let y = drawWrappedText(ctx, project.title, 72, 270, width, 90);
        ctx.fillStyle = theme.soft; screenFont(ctx, 34, 500);
        y = drawWrappedText(ctx, project.desc, 72, y + 4, width, 49) + 26;
        project.facts.forEach(([name, value]) => {
            ctx.fillStyle = theme.soft; screenFont(ctx, 28, 500); ctx.fillText(name, 72, y);
            ctx.fillStyle = theme.ink; screenFont(ctx, 28, 700);
            y = drawWrappedText(ctx, value, 232, y, width - 160, 38) + 18;
        });
    },
    notes(ctx, project, page) {
        const { theme } = project, row = 860 / page.notes.length;
        page.notes.forEach(([title, text], i) => {
            const y = 140 + i * row;
            if (i) { ctx.fillStyle = theme.panel; ctx.fillRect(72, y, 1776, 3); }
            ctx.fillStyle = theme.ink; screenFont(ctx, 56, 800);
            drawWrappedText(ctx, title, 72, y + 118, 740, 64);
            ctx.fillStyle = theme.soft; screenFont(ctx, 38, 500);
            drawWrappedText(ctx, text, 860, y + 112, 980, 54);
        });
    },
    merge(ctx, project, page) {
        const { theme } = project;
        ctx.fillStyle = theme.ink; screenFont(ctx, 46, 700);
        drawWrappedText(ctx, page.lead, 72, 220, 1500, 62);
        const row = i => 440 + i * 165, middle = row(1.5);
        ctx.strokeStyle = theme.accent; ctx.lineWidth = 5; ctx.lineCap = 'round';
        const curve = (x1, y1, x2, y2) => { const m = (x1 + x2) / 2; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.bezierCurveTo(m, y1, m, y2, x2, y2); ctx.stroke(); };
        page.from.forEach((_, i) => curve(520, row(i), 820, middle));
        page.to.forEach((_, i) => curve(1100, middle, 1400, row(i)));
        const chip = (label, x, y, w) => {
            ctx.fillStyle = theme.panel; ctx.beginPath(); ctx.roundRect(x, y - 52, w, 104, 22); ctx.fill();
            ctx.fillStyle = theme.ink; screenFont(ctx, 36, 700); ctx.textAlign = 'center'; ctx.fillText(label, x + w / 2, y + 13);
        };
        page.from.forEach((label, i) => chip(label, 72, row(i), 448));
        page.to.forEach((label, i) => chip(label, 1400, row(i), 448));
        ctx.fillStyle = theme.accent; ctx.beginPath(); ctx.arc(960, middle, 168, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = theme.on; screenFont(ctx, 58, 800); ctx.fillText(page.into, 960, middle + 20);
        ctx.textAlign = 'left';
    },
    feeds(ctx, project, page) {
        page.feeds.forEach((feed, i) => {
            const x = 72 + i * 906, y = 140, ink = '#1d2a1b';
            ctx.fillStyle = feed.bg; ctx.beginPath(); ctx.roundRect(x, y, 870, 870, 28); ctx.fill();
            ctx.fillStyle = ink; screenFont(ctx, 56, 800); ctx.fillText(feed.title, x + 48, y + 92);
            screenFont(ctx, 32, 500); drawWrappedText(ctx, feed.text, x + 48, y + 150, 774, 44);
            feed.cards.forEach(([name, cx, cy, w, h]) => {
                const radius = 36 * h / monitorImages[name].naturalHeight || 26; // matches the card's own corners
                ctx.save(); ctx.shadowColor = '#1d2a1b33'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12; ctx.fillStyle = '#fff';
                ctx.beginPath(); ctx.roundRect(x + cx, y + 300 + cy, w, h, radius); ctx.fill(); ctx.restore();
                drawWhole(ctx, name, x + cx, y + 300 + cy, w, h, radius);
            });
        });
    },
    screen(ctx, project, page) {
        drawWhole(ctx, page.image, 72, 124, 1776, 900, 18);
    }
};
// Where the live website sits on a screen page: exactly over its still.
const projectLiveBox = { x: 240, y: 124, width: 1440, height: 900 };

function drawProjectWorkspace() {
    if (!monitorWorkspaceCtx) return;
    const ctx = monitorWorkspaceCtx, project = activeProject();
    ctx.save();
    ctx.setTransform(monitorScale, 0, 0, monitorScale, 0, 0);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    projectHits = [];
    ctx.fillStyle = project ? project.theme.bg : '#17251d';
    ctx.fillRect(0, 0, 1920, 1080);
    if (project) {
        const { theme, pages } = project, page = pages[activeProjectPage];
        let x = 46;
        x += drawPill(ctx, 'All projects', x, 24, { ink: theme.ink, bg: theme.panel }, () => showProject('')) + 30;
        pages.forEach((item, i) => {
            const on = i === activeProjectPage;
            x += drawPill(ctx, item.name, x, 24, on ? { ink: theme.on, bg: theme.accent } : { ink: theme.ink }, () => showProjectPage(i)) + 6;
        });
        drawPill(ctx, `${page.cta || project.cta} ↗`, 1800, 24, { ink: theme.ink, bg: theme.panel }, () => window.open(page.link || project.link, '_blank', 'noopener,noreferrer'), true);
        projectPages[page.type](ctx, project, page);
    } else {
        ctx.fillStyle = '#f7f6f2'; screenFont(ctx, 40, 800); ctx.fillText('Selected work', 46, 66);
        projectsData.forEach((item, i) => {
            const w = 592, h = 456, x = 46 + (i % 3) * (w + 26), y = 104 + Math.floor(i / 3) * (h + 22);
            drawCover(ctx, item, x, y, w, 370, 18);
            ctx.fillStyle = '#f7f6f2'; screenFont(ctx, 30, 700); ctx.fillText(item.title, x + 4, y + 412);
            ctx.fillStyle = '#c4d2bd'; screenFont(ctx, 24, 500); ctx.fillText(item.subtitle, x + 4, y + 445);
            projectHits.push({ x, y, w, h, action: () => showProject(item.id) });
        });
    }
    ctx.restore();
}

// ---------------- Navigation ----------------
function projectPageText(project, page) {
    if (page.type === 'overview') return `${project.title}. ${project.desc} ${project.facts.map(fact => fact.join(': ')).join('. ')}.`;
    if (page.type === 'notes') return page.notes.map(note => note.join(': ')).join(' ');
    if (page.type === 'merge') return `${page.lead} From ${page.from.join(', ')} to one app with ${page.to.join(', ')}.`;
    if (page.type === 'feeds') return page.feeds.map(feed => `${feed.title}: ${feed.text}`).join(' ');
    return `${page.name} screenshot.`;
}
function syncProjectControls() {
    const bar = document.getElementById('monitor-controls'), list = document.getElementById('project-list'), nav = document.getElementById('project-nav');
    const held = bar.contains(document.activeElement), project = activeProject();
    if (!list.childElementCount) projectsData.forEach(item => {
        const button = document.createElement('button');
        button.type = 'button'; button.textContent = item.short; button.dataset.open = item.id;
        button.addEventListener('click', () => showProject(item.id));
        list.append(button);
    });
    const switched = list.hidden !== !!project, last = bar.dataset.project;
    list.hidden = !!project; nav.hidden = !project;
    bar.dataset.project = activeProjectSlug;
    if (project) {
        const page = project.pages[activeProjectPage], link = document.getElementById('project-link');
        document.getElementById('project-page').textContent = `${page.name}, ${activeProjectPage + 1} of ${project.pages.length}`;
        link.href = page.link || project.link; link.textContent = page.cta || project.cta;
        document.getElementById('project-description').textContent = projectPageText(project, page);
    }
    // The button that was pressed may have just gone: keep the keyboard in the bar.
    if (held && switched) (project ? document.getElementById('project-next') : list.querySelector(`[data-open="${last}"]`))?.focus();
}
function showProjectPage(page) {
    activeProjectPage = page;
    drawMonitorScreen();
    updateLiveIframeContent();
    syncProjectControls();
}
function showProject(slug, page = 0) {
    activeProjectSlug = slug;
    showProjectPage(page);
    window.syncPortfolioRoute?.();
    window.syncMobilePortfolio?.();
}
// Turn the page; past either end, go on to the neighbouring project.
function stepProject(step) {
    const index = projectsData.indexOf(activeProject()), page = activeProjectPage + step;
    if (projectsData[index].pages[page]) { showProjectPage(page); return; }
    const next = projectsData[(index + step + projectsData.length) % projectsData.length];
    showProject(next.id, step > 0 ? 0 : next.pages.length - 1);
}
