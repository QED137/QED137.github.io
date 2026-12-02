/*
 * Site header for janmajay.de — one navigation bar for every page.
 *
 * Usage on each page (already in place on your pages):
 *   <header id="site-header" data-active="contact"></header>
 *   <script src="scripts/header.js"></script>        (from a subfolder: ../scripts/header.js)
 *
 * data-active must match one of the "id" values in NAV below.
 * Needs the Tailwind CDN + the brand colours in tailwind.config (as on your pages).
 */
(function () {
  // ---------- Edit your menu here ----------
  const NAV = [
    { id: 'home',     label: 'Home',     href: '/' },
    { id: 'skills',   label: 'Skills',   href: '/#skills' },
    { id: 'projects', label: 'Projects', href: '/projects/project.html' },
    { id: 'blog',     label: 'Blog',     href: '/blogs/blogs.html' },
    { id: 'gallery', label: 'Gallery', href: '/gallery.html' },
    { id: 'contact', label: 'Contact', href: '/contact.html' },
  ];
  const BRAND = { name: 'Janmajay Kumar', initials: 'JK', href: '/' };

  const root = document.documentElement;
  const host = document.getElementById('site-header');
  if (!host) return;
  const active = host.dataset.active || '';

  // Apply saved theme as early as possible (pages without their own theme code get it too)
  try {
    if (localStorage.theme === 'dark' ||
        (!('theme' in localStorage) && matchMedia('(prefers-color-scheme: dark)').matches)) {
      root.classList.add('dark');
    }
  } catch (e) { /* storage blocked: follow system default */ }

  const sun  = '<svg viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const moon = '<svg viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const bars = '<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  const close = '<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  const desktopLinks = NAV.map(item => {
    const on = item.id === active;
    return `<a href="${item.href}" ${on ? 'aria-current="page"' : ''}
      class="relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors
             ${on ? 'bg-brand-500/10 text-brand-600 dark:text-brand-500'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/5'}">
      ${item.label}</a>`;
  }).join('');

  const mobileLinks = NAV.map(item => {
    const on = item.id === active;
    return `<a href="${item.href}" ${on ? 'aria-current="page"' : ''}
      class="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium
             ${on ? 'bg-brand-500/10 text-brand-600 dark:text-brand-500'
                  : 'text-slate-700 hover:bg-slate-900/5 dark:text-slate-200 dark:hover:bg-white/5'}">
      ${item.label}${on ? '<span class="h-1.5 w-1.5 rounded-full bg-brand-500"></span>' : ''}</a>`;
  }).join('');

  host.className = 'sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ' +
                   'border-b border-transparent bg-white/40 dark:bg-slate-900/40 backdrop-blur-md';
  host.innerHTML = `
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main">
      <a href="${BRAND.href}" class="group flex items-center gap-2.5" aria-label="${BRAND.name}, home">
        <span class="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-600
                     text-sm font-bold tracking-tight text-white shadow-sm transition-transform group-hover:scale-105">
          ${BRAND.initials}</span>
        <span class="text-[15px] font-semibold tracking-tight text-slate-900 dark:text-white">${BRAND.name}</span>
      </a>

      <div class="hidden items-center gap-1 md:flex">${desktopLinks}</div>

      <div class="flex items-center gap-1">
        <button id="theme-switch" type="button" aria-label="Toggle dark mode"
                class="grid h-9 w-9 place-items-center rounded-full text-slate-600 transition-colors
                       hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white">
          <span class="dark:hidden">${moon}</span><span class="hidden dark:inline">${sun}</span>
        </button>
        <button id="nav-menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav-mobile"
                class="grid h-9 w-9 place-items-center rounded-full text-slate-700 hover:bg-slate-900/5
                       dark:text-slate-200 dark:hover:bg-white/5 md:hidden">
          <span class="icon-open">${bars}</span><span class="icon-close hidden">${close}</span>
        </button>
      </div>
    </nav>

    <div id="nav-mobile" class="hidden border-t border-slate-200/70 dark:border-slate-800 md:hidden">
      <div class="mx-auto max-w-6xl space-y-1 px-4 py-3 sm:px-6">${mobileLinks}</div>
    </div>`;

  // ---------- Glass effect once the page scrolls ----------
  const solid = ['bg-white/75', 'dark:bg-slate-900/75', 'backdrop-blur-lg', 'shadow-[0_1px_0_rgba(15,23,42,0.04),0_8px_24px_rgba(15,23,42,0.06)]',
                 'border-slate-200/70', 'dark:border-slate-800'];
  const onScroll = () => {
    const scrolled = window.scrollY > 8 || !mobile.classList.contains('hidden');
    solid.forEach(c => host.classList.toggle(c, scrolled));
    host.classList.toggle('border-transparent', !scrolled);
  };

  // ---------- Theme ----------
  document.getElementById('theme-switch').addEventListener('click', () => {
    root.classList.toggle('dark');
    try { localStorage.theme = root.classList.contains('dark') ? 'dark' : 'light'; } catch (e) {}
  });

  // ---------- Mobile menu ----------
  const btn = document.getElementById('nav-menu-btn');
  const mobile = document.getElementById('nav-mobile');
  const setMenu = (open) => {
    mobile.classList.toggle('hidden', !open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    btn.querySelector('.icon-open').classList.toggle('hidden', open);
    btn.querySelector('.icon-close').classList.toggle('hidden', !open);
    onScroll();
  };
  btn.addEventListener('click', () => setMenu(mobile.classList.contains('hidden')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  matchMedia('(min-width: 768px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();