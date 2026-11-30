(() => {
  const page = document.querySelector('.faith-page');
  if (!page) return;
  const section = page.querySelector('.faith-shorts');
  if (section) {
    const id = section.dataset.playlistId.trim();
    const container = section.querySelector('.faith-shorts-player');
    const link = section.querySelector('.faith-shorts-link');
    const title = section.querySelector('h2');
    if (/^PL[A-Za-z0-9_-]+$/.test(id) && container && link && title) {
      const url = new URL('https://www.youtube-nocookie.com/embed');
      url.searchParams.set('listType', 'playlist');
      url.searchParams.set('list', id);
      const frame = document.createElement('iframe');
      frame.src = url.href;
      frame.title = title.textContent.trim() + ' playlist';
      frame.loading = 'lazy';
      frame.allow = 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      container.replaceChildren(frame);
      link.href = 'https://www.youtube.com/playlist?list=' + encodeURIComponent(id);
    }
  }
  const buttons = [...page.querySelectorAll('[data-faith-view]')];
  if (buttons.length === 2 && page.querySelector('.faith-shorts') && page.querySelector('.faith-slides')) {
    buttons.forEach((button) => button.addEventListener('click', () => {
      page.dataset.activePane = button.dataset.faithView;
      buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    }));
    page.dataset.enhanced = 'true';
  }
})();
