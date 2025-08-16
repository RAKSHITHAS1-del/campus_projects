/* Shared interactions */
(function(){
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];
  const body = document.body;

  // Theme toggle
  const themeToggle = $('#themeToggle');
  const savedTheme = localStorage.getItem('theme') || 'dark';
  if(savedTheme === 'light') body.classList.add('light');
  if(themeToggle){
    themeToggle.addEventListener('click', () => {
      body.classList.toggle('light');
      localStorage.setItem('theme', body.classList.contains('light') ? 'light' : 'dark');
    });
  }

  // Mobile menu
  const hamburger = $('#hamburger');
  const mobileNav = $('#mobileNav');
  if(hamburger && mobileNav){
    hamburger.addEventListener('click', () => {
      const open = mobileNav.style.display === 'flex';
      mobileNav.style.display = open ? 'none' : 'flex';
    });
  }

  // Footer year
  const y = $('#year'); if(y) y.textContent = new Date().getFullYear();

  // Helper: currency
  const price = n => `₹${n.toLocaleString('en-IN')}`;

  // Page-specific logic
  const page = body.dataset.page;

  if(page === 'home'){
    // Render featured (take first 6 from projects if available on window.PROJECTS)
    const grid = document.getElementById('featuredGrid');
    if(grid && window.PROJECTS){
      const items = window.PROJECTS.slice(0, 6);
      grid.innerHTML = items.map(cardHTML).join('');
    }
  }

  if(page === 'projects'){
    const grid = $('#projectsGrid');
    const searchInput = $('#searchInput');
    const categorySelect = $('#categorySelect');
    const sortSelect = $('#sortSelect');

    // Pre-select category from hash e.g. #filter=AI/ML
    const fromHash = new URLSearchParams(location.hash.replace('#','')).get('filter') || '';
    if(fromHash) categorySelect.value = fromHash;

    // Pre-fill search from query ?q=...
    const q = new URLSearchParams(location.search).get('q') || '';
    if(q) searchInput.value = q;

    function apply(){
      let data = [...(window.PROJECTS || [])];
      const query = searchInput.value.trim().toLowerCase();
      const cat = categorySelect.value;

      if(query){
        data = data.filter(p =>
          (p.title + ' ' + p.tags.join(' ') + ' ' + p.tech.join(' ')).toLowerCase().includes(query)
        );
      }
      if(cat){
        data = data.filter(p => p.category === cat || (cat==='Data' && p.category==='Data'));
      }
      const sort = sortSelect.value;
      if(sort === 'low') data.sort((a,b)=> a.price - b.price);
      if(sort === 'high') data.sort((a,b)=> b.price - a.price);

      grid.innerHTML = data.map(cardHTML).join('') || `<p class="muted">No projects found. Try changing filters.</p>`;
    }

    [searchInput, categorySelect, sortSelect].forEach(el => el && el.addEventListener('input', apply));
    apply();
  }

  if(page === 'project'){
    const container = $('#projectContainer');
    const id = new URLSearchParams(location.search).get('id');
    const p = (window.PROJECTS || []).find(x => x.id === id);
    if(!p){
      container.innerHTML = `<p>Project not found. <a href="projects.html">Back to projects</a></p>`;
      return;
    }
    container.innerHTML = `
      <div class="grid-2">
        <div>
          <div class="card">
            <div class="thumb" style="height:220px"></div>
            <h1 class="title">${p.title}</h1>
            <p class="muted">${p.category} • ${p.level}</p>
            <p>${p.description}</p>
            <p><strong>Technologies:</strong> ${p.tech.join(', ')}</p>
            <p><strong>Deliverables:</strong> Source code, Report, PPT, Abstract, Setup Guide</p>
          </div>
        </div>
        <div>
          <div class="card">
            <h3>Pricing</h3>
            <p class="muted">Base package</p>
            <h2>${price(p.price)}</h2>
            <ul>
              <li>Guided setup call</li>
              <li>Customizable modules</li>
              <li>Q&A support for viva</li>
            </ul>
            <div style="display:flex;gap:10px;margin-top:10px">
              <a class="btn primary" href="contact.html">Get This Project</a>
              <a class="btn" href="projects.html">Back</a>
            </div>
          </div>
          <div class="card">
            <h3>Syllabus Mapping</h3>
            <p>${p.syllabus}</p>
          </div>
        </div>
      </div>
    `;
  }

  // Card HTML helper
  function cardHTML(p){
    return `
      <a href="project.html?id=${encodeURIComponent(p.id)}" class="card">
        <div class="thumb"></div>
        <div class="title">${p.title}</div>
        <div class="muted">${p.category} • ${p.level}</div>
        <div><strong>${price(p.price)}</strong></div>
        <div class="muted small">${p.tags.map(t=>`#${t}`).join(' ')}</div>
      </a>
    `;
  }
})();
