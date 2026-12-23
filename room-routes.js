/* Every stop in the room has its own address (#projects/campus-connect), so it can be
   linked, bookmarked and reached with the browser's back button. */
(() => {
    const paths = ['home', 'skills', 'experience', 'projects', 'education', 'contact'];
    const labels = ['Home', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'];
    const owner = 'Sai Pranathi Boyina · Product Designer';
    const status = document.getElementById('route-status');
    let applying = false;

    window.readPortfolioRoute = () => {
        const [path, project = ''] = decodeURIComponent(location.hash.slice(1)).split('/');
        const legacy = Number(new URLSearchParams(location.search).get('sec')); // older ?sec=3 links
        const section = path ? paths.indexOf(path) : legacy;
        return {
            section: paths[section] ? section : 0,
            project: section === 3 && projectsData.some(p => p.id === project) ? project : ''
        };
    };
    window.applyPortfolioRoute = (force = false) => {
        const route = readPortfolioRoute();
        applying = true;
        if (force || route.section !== currentSection) goToSection(route.section);
        if (route.section === 3 && route.project !== activeProjectSlug) showProject(route.project);
        applying = false;
        syncPortfolioRoute(false);
    };
    window.syncPortfolioRoute = (record = true) => {
        const project = currentSection === 3 && projectsData.find(p => p.id === activeProjectSlug);
        const name = project ? project.title : labels[currentSection];
        const title = currentSection ? `${name} · Sai Pranathi Boyina` : owner;
        if (document.title !== title) {
            document.title = title;
            status.textContent = project ? `${project.title}. ${project.desc}` : name;
        }
        // Project controls under the monitor.
        document.getElementById('project-all').hidden = !project;
        const story = document.getElementById('project-story');
        story.href = `overview.html#${project ? project.id : 'work'}`;
        story.textContent = project ? 'Read about this project' : 'Read about the work';
        if (applying || !record) return;
        const hash = currentSection ? `#${paths[currentSection]}${project ? '/' + project.id : ''}` : '';
        if ((location.hash === '#home' ? '' : location.hash) !== hash) history.pushState(null, '', location.pathname + (hash || location.search.replace(/[?&]sec=\d+/, '')));
    };
    // Before the model arrives the address alone is enough: loading ends by reading it.
    window.addEventListener('popstate', () => { if (officeModel) applyPortfolioRoute(); });
})();
