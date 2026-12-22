/* Native, scrollable counterparts to the room's screens on compact viewports. */
(() => {
    const media = window.matchMedia('(max-width: 900px)');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const names = ['Home','Skills','Experience','Projects','Education','Contact'];
    const order = [0,1,3,2,4,5];
    const paths = {
        0:'<path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
        1:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M2 21h20"/>',
        3:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 9v12"/>',
        2:'<rect x="5" y="4" width="14" height="18" rx="3"/><path d="M9 4V2h6v2M9 16h6M9 12h6"/>',
        4:'<path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v7c4 3 8 3 12 0v-7m4-2v7"/>',
        5:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/>',
        up:'<path d="m6 15 6-6 6 6"/>',
        next:'<path d="m9 6 6 6-6 6"/>',
        back:'<path d="M19 12H5m6-6-6 6 6 6"/>'
    };
    const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[n]}</svg>`;
    const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const link = (url, label, style='') => `<a class="mobile-action ${style}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
    const tags = values => `<ul class="mobile-tags">${values.map(v=>`<li>${esc(v)}</li>`).join('')}</ul>`;
    const chip = (attribute, id, label, active) => `<button type="button" data-${attribute}="${esc(id)}" aria-pressed="${active}">${esc(label)}</button>`;

    const sheet = document.createElement('section');
    sheet.id = 'mobile-content'; sheet.hidden = true;
    sheet.innerHTML = `<div class="mobile-head"><h2></h2><button type="button" class="mobile-expand" aria-expanded="false">${icon('up')}</button></div><div class="mobile-chips" role="group"></div><div class="mobile-scroll"></div>`;
    const title = sheet.querySelector('h2');
    const expand = sheet.querySelector('.mobile-expand');
    const chips = sheet.querySelector('.mobile-chips');
    const body = sheet.querySelector('.mobile-scroll');
    const pager = document.createElement('nav');
    pager.id = 'mobile-section-controls'; pager.setAttribute('aria-label', 'Section navigation');
    pager.innerHTML = order.map(n=>`<button type="button" data-section="${n}"><i>${icon(n)}</i><span>${names[n]}</span></button>`).join('');
    document.body.append(sheet, pager);
    // Held sideways, the 3D phone is too small to read, so Contact gets a sheet too.
    const sideways = matchMedia('(max-height: 519px) and (orientation: landscape)');
    let previousSection = -1, renderedHtml = null;

    function setExpanded(open) {
        sheet.classList.toggle('expanded', open);
        expand.setAttribute('aria-expanded', String(open));
        expand.setAttribute('aria-label', open ? 'Show the room' : 'Expand details');
    }

    const cover = p => `<img class="mobile-cover" src="${esc(monitorImages[p.id === 'cms-websites' ? 'vibrantvista' : p.id].getAttribute('src'))}" alt="${esc(p.title)} preview">`;
    // Each view returns the sheet's chips (optional) and scrolling content.
    const views = {
        1() {
            const shown = skillsCategories.filter(c=>activeSkillTab==='all' || c.id===activeSkillTab);
            return {
                chips: chip('skill','all','Overview',activeSkillTab==='all') + skillsCategories.map(c=>chip('skill',c.id,c.short,c.id===activeSkillTab)).join(''),
                html: `<div class="${shown.length>1?'mobile-grid':''}">` + shown.map(c=>`<article class="mobile-card"><h3>${esc(c.title)}</h3><p>${esc(c.description)}</p>${tags(c.skills)}${shown.length>1?'':`<p>${esc(c.outcome)}</p><p class="mobile-muted">${esc(c.tools)}</p>`}</article>`).join('') + '</div>'
            };
        },
        2() {
            const key = experienceOrder[activeExperienceIndex], job = portfolioExperience[key];
            return {
                accent: job.colors[0] === '#df681c' ? job.colors[1] : job.colors[0],
                chips: experienceOrder.map((id,i)=>chip('company',i,portfolioExperience[id].name,id===key)).join(''),
                html: `<div class="mobile-role"><h3>${esc(job.role)}</h3><p class="mobile-muted">${esc(job.dates.toLowerCase().replace(/\b[a-z]/g,c=>c.toUpperCase()).replace('—','–'))}</p></div>`
                    + `<ul class="mobile-points">${job.points.map(([head,detail])=>`<li><strong>${esc(head)}</strong><p>${esc(detail)}</p></li>`).join('')}</ul>`
                    + link(job.website,`Visit ${new URL(job.website).hostname} ↗`,'primary')
            };
        },
        3() {
            const p = projectsData.find(p=>p.id===activeProjectSlug);
            if (p) return { html: `<button type="button" class="mobile-back" data-project="">${icon('back')}All projects</button><article class="mobile-detail">${cover(p)}<h3>${esc(p.title)}</h3><p class="mobile-muted">${esc(p.subtitle)}</p><p>${esc(p.desc)}</p>${tags(p.highlights)}<p class="mobile-muted">Tools: ${esc(p.tools.join(', '))}</p>${link(p.link,p.id==='cms-websites'?'Visit VibrantVista ↗':p.ctaText,'primary')}${p.id==='cms-websites'?link('https://dityajewellery.great-site.net','Visit Ditya Jewellery ↗'):''}</article>` };
            return { html: '<div class="mobile-grid">' + projectsData.map(p=>`<button type="button" class="mobile-card mobile-project" data-project="${esc(p.id)}">${cover(p)}<span><span><strong>${esc(p.title)}</strong><small>${esc(p.subtitle)}</small></span>${icon('next')}</span></button>`).join('') + '</div>'
                + link(document.getElementById('monitor-behance-link').href,'View all work on Behance ↗') };
        },
        4() {
            const text = (card, name) => esc(card.querySelector('.edu-card-'+name).textContent);
            return { html: [...document.querySelectorAll('#edu-cards-col .edu-callout-card')].map(card=>`<article class="mobile-card"><h3>${text(card,'title')}</h3><p>${text(card,'inst')}</p><div class="mobile-edu-meta"><span>${text(card,'badge')}</span><span>${text(card,'grade')}</span></div></article>`).join('') };
        },
        5() {
            if (!sideways.matches) return null;
            return { html: `<a class="mobile-action primary" href="mailto:boyinasaipranathi@gmail.com">Email me</a>`
                + link('https://www.linkedin.com/in/sai-pranathi-boyina-193ba723b/','LinkedIn ↗')
                + link('Boyina_Sai_Pranathi_CV.pdf','Resume (PDF) ↗')
                + link(BEHANCE_PROFILE_URL,'Behance ↗') };
        }
    };

    window.syncMobilePortfolio = function() {
        if (!media.matches) {
            sheet.hidden = true; previousSection = -1;
            delete document.body.dataset.mobileSection;
            return;
        }
        const changed = previousSection !== currentSection;
        previousSection = currentSection;
        document.body.dataset.mobileSection = currentSection;
        pager.querySelectorAll('button').forEach(button=>{
            if (Number(button.dataset.section) === currentSection) button.setAttribute('aria-current','page');
            else button.removeAttribute('aria-current');
        });
        // Home uses the hero panel; Contact normally uses the phone itself.
        const view = views[currentSection]?.();
        sheet.hidden = !view;
        if (!view) return;
        if (changed) setExpanded(false);
        title.textContent = names[currentSection];
        sheet.setAttribute('aria-label', names[currentSection]);
        sheet.style.setProperty('--chip', view.accent || '#244735');
        const chipScroll = changed ? 0 : chips.scrollLeft;
        chips.hidden = !view.chips;
        chips.style.display = view.chips ? '' : 'none';
        chips.classList.toggle('even', currentSection === 2);
        chips.innerHTML = view.chips || '';
        chips.scrollLeft = chipScroll;
        if (renderedHtml !== view.html) {
            body.innerHTML = renderedHtml = view.html;
            body.scrollTop = 0;
        }
        if (changed) {
            body.scrollTop = 0;
            if (!reducedMotion.matches) sheet.animate([{transform:'translateY(60px)',opacity:0},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'});
        }
    };

    expand.addEventListener('click',()=>setExpanded(!sheet.classList.contains('expanded')));
    sheet.addEventListener('click',event=>{
        const target = event.target.closest('[data-project], [data-skill], [data-company]');
        if (!target) return;
        const {project, skill, company} = target.dataset;
        if (project !== undefined) {
            showProject(project);
            setExpanded(project !== '');
            body.querySelector('button')?.focus({preventScroll:true});
            return;
        }
        if (skill !== undefined) setSkillTab(skill);
        else selectExperienceBadge(Number(company));
        // The chips were redrawn, so restore focus and reveal the chosen one.
        const active = chips.querySelector('[aria-pressed="true"]');
        active?.focus({preventScroll:true});
        active?.scrollIntoView({block:'nearest',inline:'center',behavior:reducedMotion.matches?'auto':'smooth'});
    });
    pager.addEventListener('click',event=>{
        const button = event.target.closest('[data-section]');
        if (button) goToSection(Number(button.dataset.section));
    });
    document.querySelectorAll('.nav-link').forEach(a=>{
        a.setAttribute('role','button'); a.tabIndex=0;
        a.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();a.click();}});
    });
    media.addEventListener('change',()=>{syncMobilePortfolio();goToSection(currentSection);});
    sideways.addEventListener('change',()=>syncMobilePortfolio());
    syncMobilePortfolio();
})();
