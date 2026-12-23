/* Compact viewports: a dock over the full-screen room, plus native panels that
   grow out of the laptop, monitor and badges when their text needs reading. */
(() => {
    const media = window.matchMedia('(max-width: 900px)');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    // Held sideways, the 3D phone is too small to read, so its links sit beside it.
    const sideways = matchMedia('(max-height: 519px) and (orientation: landscape)');
    const names = ['Home','Skills','Experience','Projects','Education','Contact'];
    const paths = {
        1:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M2 21h20"/>',
        3:'<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/>',
        2:'<rect x="5" y="4" width="14" height="18" rx="3"/><path d="M9 4V2h6v2M9 16h6M9 12h6"/>',
        4:'<path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v7c4 3 8 3 12 0v-7m4-2v7"/>',
        5:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/>',
        close:'<path d="m6 6 12 12M18 6 6 18"/>',
        back:'<path d="m15 5-7 7 7 7"/>',
        next:'<path d="m9 5 7 7-7 7"/>'
    };
    const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[n]}</svg>`;
    const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const link = (url, label, style='') => `<a class="panel-action ${style}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
    const tags = values => `<ul class="panel-tags">${values.map(v=>`<li>${esc(v)}</li>`).join('')}</ul>`;
    const make = (tag, id, label) => {
        const element = document.createElement(tag);
        element.id = id; element.hidden = true; element.setAttribute('aria-label', label);
        document.body.append(element);
        return element;
    };

    const panel = make('section','mobile-panel','Section details');
    panel.innerHTML = `<div class="panel-head"><button type="button" data-back data-project="" aria-label="All projects">${icon('back')}</button><h2></h2><button type="button" data-close aria-label="Close and show the room">${icon('close')}</button></div><div class="panel-chips" role="group" aria-label="Filter"></div><div class="panel-body"></div>`;
    const [title, back, chips, body] = ['h2','[data-back]','.panel-chips','.panel-body'].map(q=>panel.querySelector(q));
    const cards = make('section','mobile-cards','Education');
    const bar = make('nav','mobile-bar','Experience badges');
    const dock = make('nav','mobile-dock','Section navigation');
    dock.hidden = false;
    dock.innerHTML = [1,3,2,4,5].map(n=>`<button type="button" data-section="${n}">${icon(n)}<span>${names[n]}</span></button>`).join('');

    const job = () => portfolioExperience[experienceOrder[activeExperienceIndex]];
    const badge = () => experienceBadges[experienceOrder[activeExperienceIndex]];
    const accent = () => job().colors[0] === '#df681c' ? job().colors[1] : job().colors[0];
    const image = (name, alt, style='') => `<img src="${esc(monitorImages[name].getAttribute('src'))}" alt="${esc(alt)}"${style && ` style="${style}"`}>`;
    const cover = p => p.id === 'ultramind' ? `<img src="ultramind_cover.webp" alt="UltraMind cover with its website">` : image(p.image, `${p.title} preview`, `background:${p.id === 'svelty-crm' ? '#101012' : p.id === 'svelty-website' ? '#050302' : p.theme.bg}`);
    // The same pages as the monitor, stacked for reading.
    const projectPage = {
        overview: () => '',
        notes: page => `<h3>${esc(page.name)}</h3><dl class="panel-notes">${page.notes.map(([head,text])=>`<div><dt>${esc(head)}</dt><dd>${esc(text)}</dd></div>`).join('')}</dl>`,
        merge: page => `<h3>${esc(page.name)}</h3><p>${esc(page.lead)}</p><div class="panel-merge">${tags(page.from)}<strong>${esc(page.into)}</strong>${tags(page.to)}</div>`,
        feeds: page => `<h3>${esc(page.name)}</h3>${page.feeds.map(feed=>`<div class="panel-feed" style="background:${feed.bg}"><strong>${esc(feed.title)}</strong><p>${esc(feed.text)}</p><div>${feed.cards.map(card=>image(card[0],card[5])).join('')}</div></div>`).join('')}`,
        screen: (page, p) => (page.image === p.image ? '' : image(page.image, `${page.name} home page`)) + (page.link ? link(page.link, `${page.cta} ↗`) : '')
    };
    const views = {
        1() {
            const all = activeSkillTab === 'all';
            return {
                title: 'Skills',
                chips: [{id:'all',short:'Overview'},...skillsCategories].map(c=>`<button type="button" data-skill="${c.id}" aria-pressed="${c.id===activeSkillTab}">${esc(c.short)}</button>`).join(''),
                html: skillsCategories.filter(c=>all || c.id===activeSkillTab).map(c=>`<article class="panel-skill" style="--skill:${c.color}"><h3>${esc(c.title)}</h3><p>${esc(c.description)}</p>${tags(c.skills)}${all?'':`<p>${esc(c.outcome)}</p><p class="dim">${esc(c.tools)}</p>`}</article>`).join('')
            };
        },
        2() {
            const {name, role, dates, points, website} = job();
            return {
                title: name, paper: true,
                html: `<p class="dim">${esc(dates.toLowerCase().replace(/\b[a-z]/g,c=>c.toUpperCase()).replace('—','–'))}</p><h3>${esc(role)}</h3><ul class="panel-points">${points.map(([head,detail])=>`<li><strong>${esc(head)}</strong><p>${esc(detail)}</p></li>`).join('')}</ul>${link(website,`Visit ${new URL(website).hostname} ↗`,'primary')}`
            };
        },
        3() {
            const p = projectsData.find(p=>p.id===activeProjectSlug);
            if (p) return { title: p.title, back: true, html: `<div class="panel-project" style="--c:${p.theme.bg}">${cover(p)}<p class="lead">${esc(p.desc)}</p><dl class="panel-facts">${p.facts.map(([name,value])=>`<div><dt>${esc(name)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>${link(p.link,`${p.cta} ↗`,'primary')}${p.pages.map(page=>projectPage[page.type](page,p)).join('')}</div>` };
            return { title: 'Projects', html: `<div class="panel-tiles">${projectsData.map(p=>`<button type="button" data-project="${esc(p.id)}">${cover(p)}<strong>${esc(p.title)}</strong><small>${esc(p.subtitle)}</small></button>`).join('')}</div>${link(BEHANCE_PROFILE_URL,'All work on Behance ↗')}` };
        },
        5() {
            return { title: 'Contact', side: true, html: `<a class="panel-action primary" href="mailto:boyinasaipranathi@gmail.com">Email me</a>${link('https://www.linkedin.com/in/sai-pranathi-boyina-193ba723b/','LinkedIn ↗')}${link('Boyina_Sai_Pranathi_CV.pdf','Resume (PDF) ↗')}${link(BEHANCE_PROFILE_URL,'Behance ↗')}` };
        }
    };

    // On-screen box of the object a panel belongs to.
    function objectBox() {
        const mesh = {1:laptopScreenMesh, 2:badge()?.card, 3:monitorScreenMesh}[currentSection];
        if (!mesh) return null;
        mesh.updateWorldMatrix(true, false);
        mesh.geometry.computeBoundingBox();
        const {min, max} = mesh.geometry.boundingBox, xs = [], ys = [];
        for (const x of [min.x,max.x]) for (const y of [min.y,max.y]) for (const z of [min.z,max.z]) {
            const point = new THREE.Vector3(x,y,z).applyMatrix4(mesh.matrixWorld).project(parallaxCamera);
            xs.push((point.x+1)*innerWidth/2); ys.push((1-point.y)*innerHeight/2);
        }
        const left = Math.min(...xs), top = Math.min(...ys);
        return {left, top, width: Math.max(...xs)-left, height: Math.max(...ys)-top};
    }
    let motion = null;
    function animatePanel(opening) {
        const box = objectBox(), rect = panel.getBoundingClientRect();
        const away = box ? { transform: `translate(${box.left+box.width/2-rect.left-rect.width/2}px, ${box.top+box.height/2-rect.top-rect.height/2}px) scale(${box.width/rect.width}, ${box.height/rect.height})`, opacity: .3 }
            : { transform: 'translateY(24px)', opacity: 0 };
        const rest = { transform: 'none', opacity: 1 };
        motion = panel.animate(opening ? [away,rest] : [rest,{...away,opacity:0}], { duration: opening ? 360 : 220, easing: opening ? 'cubic-bezier(.2,.8,.2,1)' : 'ease-in' });
        return motion;
    }
    function setPanel(open, instant = false) {
        if (open === !panel.hidden && !motion?.closing) return;
        motion?.cancel(); motion = null;
        if (open) {
            panel.hidden = false;
            if (!instant && !reducedMotion.matches) animatePanel(true);
        } else if (instant || reducedMotion.matches) panel.hidden = true;
        else {
            const closing = animatePanel(false);
            closing.closing = true;
            closing.onfinish = () => { panel.hidden = true; if (motion === closing) motion = null; };
        }
    }

    let previousSection = -1, rendered = '';
    function render() {
        const view = views[currentSection]?.();
        if (!view) return;
        title.textContent = view.title;
        panel.setAttribute('aria-label', view.title);
        panel.classList.toggle('paper', !!view.paper);
        panel.classList.toggle('side', !!view.side);
        back.style.display = view.back ? '' : 'none';
        chips.style.display = view.chips ? '' : 'none';
        const scroll = chips.scrollLeft;
        chips.innerHTML = view.chips || '';
        chips.scrollLeft = scroll;
        if (rendered !== view.html) { body.innerHTML = rendered = view.html; body.scrollTop = 0; }
    }
    window.syncMobilePortfolio = function() {
        if (!media.matches) {
            setPanel(false, true); cards.hidden = bar.hidden = true; previousSection = -1;
            delete document.body.dataset.mobileSection;
            return;
        }
        const changed = previousSection !== currentSection;
        previousSection = currentSection;
        document.body.dataset.mobileSection = currentSection;
        dock.querySelectorAll('button').forEach(button=>{
            if (Number(button.dataset.section) === currentSection) button.setAttribute('aria-current','page');
            else button.removeAttribute('aria-current');
        });
        if (changed) {
            setPanel(false, true);
            Object.values(experienceBadges).forEach(state=>{ state.flipped = false; });
        }
        document.body.style.setProperty('--accent', accent());
        cards.hidden = currentSection !== 4;
        bar.hidden = currentSection !== 2;
        if (currentSection === 4 && !cards.childElementCount) {
            const text = (card, name) => esc(card.querySelector('.edu-card-'+name).textContent);
            cards.innerHTML = [...document.querySelectorAll('#edu-cards-col .edu-callout-card')].map(card=>`<article><h2>${text(card,'title')}</h2><p>${text(card,'inst')}</p><div><span>${text(card,'badge')}</span><span>${text(card,'grade')}</span></div></article>`).join('');
        }
        if (currentSection === 4 && changed) cards.scrollLeft = 0;
        if (currentSection === 2) {
            const focused = document.activeElement?.closest?.('#mobile-bar button')?.dataset.step;
            bar.innerHTML = `<button type="button" class="mobile-pill arrow" data-step="-1" aria-label="Previous badge">${icon('back')}</button><button type="button" class="mobile-pill go" data-step="0">Read about ${esc(job().name)}</button><button type="button" class="mobile-pill arrow" data-step="1" aria-label="Next badge">${icon('next')}</button>`;
            if (focused) bar.querySelector(`[data-step="${focused}"]`).focus({preventScroll:true});
        }
        render();
        // A badge turns first, then its details open; the other panels wait for the camera.
        if (currentSection === 2 && !changed) {
            if (!badge()?.flipped) setPanel(false);
            else if (panel.hidden) setTimeout(()=>{ if (currentSection === 2 && badge().flipped) setPanel(true); }, reducedMotion.matches ? 0 : 520);
        }
        if (!sectionCameraMoving) landed();
    };
    function landed() {
        if (media.matches && !sectionCameraMoving && previousSection !== landedSection) {
            landedSection = previousSection;
            if ([1,3].includes(currentSection) || (currentSection === 5 && sideways.matches)) setPanel(true);
        }
    }
    let landedSection = 0;
    window.onPortfolioSectionLanded = () => { landedSection = -1; landed(); };
    window.openMobilePanel = () => { if (media.matches && !sectionCameraMoving) setPanel(true); };

    panel.addEventListener('click',event=>{
        const target = event.target.closest('[data-close], [data-project], [data-skill]');
        if (!target) return;
        if (target.hasAttribute('data-close')) {
            if (currentSection === 2) toggleFlipActiveBadge();
            else setPanel(false);
        } else if (target.dataset.project !== undefined) {
            const opened = activeProjectSlug;
            showProject(target.dataset.project);
            (activeProjectSlug ? back : body.querySelector(`[data-project="${opened}"]`))?.focus({preventScroll: !!activeProjectSlug});
        } else {
            setSkillTab(target.dataset.skill);
            const active = chips.querySelector('[aria-pressed="true"]');
            active?.focus({preventScroll:true});
            active?.scrollIntoView({block:'nearest',inline:'center',behavior:reducedMotion.matches?'auto':'smooth'});
        }
    });
    bar.addEventListener('click',event=>{
        const step = event.target.closest('[data-step]')?.dataset.step;
        if (step === undefined) return;
        if (step === '0') toggleFlipActiveBadge();
        else selectExperienceBadge(activeExperienceIndex + Number(step));
    });
    dock.addEventListener('click',event=>{
        const button = event.target.closest('[data-section]');
        if (button) goToSection(Number(button.dataset.section));
    });
    media.addEventListener('change',()=>{syncMobilePortfolio();goToSection(currentSection);});
    sideways.addEventListener('change',()=>{ if (media.matches && currentSection === 5) setPanel(sideways.matches, true); });
    syncMobilePortfolio();
})();
