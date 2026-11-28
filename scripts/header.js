(function () {
  const header = document.getElementById('site-header');
  if (!header) return;

  const active = (header.dataset.active || '').toLowerCase();
  const isHome = active === 'home';
  const anchorPrefix = isHome ? '' : '/';
  const brandHref = isHome ? '#top' : '/#top';

  const navItems = [
    { key: 'home', label: 'Home', href: '/' },
    { key: 'research', label: 'Research', href: anchorPrefix + '#research' },
    { key: 'software', label: 'Software', href: anchorPrefix + '#software' },
    { key: 'projects', label: 'Projects', href: '/projects/project.html' },
    { key: 'skills', label: 'Skills', href: anchorPrefix + '#skills' },
    { key: 'about', label: 'About', href: anchorPrefix + '#about' },
    { key: 'blog', label: 'Blog', href: '/blogs/blogs.html' },
    { key: 'gallery', label: 'Gallery', href: '/gallery.html' },
    { key: 'contact', label: 'Contact', href: anchorPrefix + '#contact' }
  ];

  const renderLinks = (isMobile) =>
    navItems
      .map((item) => {
        const isCurrent = item.key === active;
        const cls = isCurrent ? 'text-brand-600' : 'hover:text-brand-600';
        const aria = isCurrent && !isMobile ? ' aria-current="page"' : '';
        return `<a class="${cls}" href="${item.href}"${aria}>${item.label}</a>`;
      })
      .join('\n        ');

  header.className =
    'sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/85 dark:bg-slate-900/85 border-b border-slate-100 dark:border-slate-800';

  header.innerHTML = `
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 items-center justify-between">
        <a href="${brandHref}" class="inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:text-brand-600">
          <span class="font-mono text-brand-600">~/</span><span>janmajay</span>
        </a>

        <nav class="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium text-slate-700 dark:text-slate-300" aria-label="Primary navigation">
          ${renderLinks(false)}
        </nav>

        <div class="flex items-center gap-2">
          <button id="theme-toggle"
            class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700
                   bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:border-brand-500"
            aria-label="Toggle dark mode" title="Toggle theme">
            <i class="fa-solid fa-moon dark:hidden"></i>
            <i class="fa-solid fa-sun hidden dark:inline"></i>
          </button>
          <button id="menuBtn" aria-controls="mobileMenu" aria-expanded="false" aria-label="Toggle navigation menu"
                  class="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
            <i class="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>
    </div>

    <div id="mobileMenu" class="md:hidden hidden border-t border-slate-100 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95">
      <div class="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-3 text-sm text-slate-700 dark:text-slate-300">
        ${renderLinks(true)}
      </div>
    </div>
  `;
})();
