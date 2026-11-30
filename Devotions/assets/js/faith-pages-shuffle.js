(() => {
  const section = document.querySelector('.faith-shorts[data-playlist-id]');
  if (!section) return;
  const id = section.dataset.playlistId.trim();
  const container = section.querySelector('.faith-shorts-player');
  const link = section.querySelector('.faith-shorts-link');
  const title = section.querySelector('h2');
  if (!/^PL[A-Za-z0-9_-]+$/.test(id) || !container || !link || !title) return;

  // The ordinary playlist remains usable if the optional YouTube API fails.
  const url = new URL('https://www.youtube-nocookie.com/embed');
  url.searchParams.set('listType', 'playlist');
  url.searchParams.set('list', id);
  url.searchParams.set('enablejsapi', '1');
  if (location.protocol === 'https:' || location.protocol === 'http:') url.searchParams.set('origin', location.origin);
  const frame = document.createElement('iframe');
  frame.src = url.href;
  frame.title = title.textContent.trim() + ' playlist';
  frame.loading = 'lazy';
  frame.allow = 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  container.replaceChildren(frame);

  let initialized = false;
  function startShuffle() {
    if (initialized || !window.YT || typeof window.YT.Player !== 'function') return;
    initialized = true;
    let stage = 'initial';
    new window.YT.Player(frame, {events: {
      onReady(event) {
        event.target.cuePlaylist({listType: 'playlist', list: id});
      },
      onStateChange(event) {
        // State 5 means the playlist is cued; this never starts playback.
        if (event.data !== 5) return;
        const player = event.target;
        if (stage === 'initial') {
          const list = player.getPlaylist();
          if (Array.isArray(list) && list.length > 1) {
            stage = 'random-cued';
            player.cuePlaylist({listType: 'playlist', list: id, index: Math.floor(Math.random() * list.length)});
            return;
          }
          stage = 'done';
          if (Array.isArray(list) && list.length === 1) player.setShuffle(true);
        } else if (stage === 'random-cued') {
          stage = 'done';
          player.setShuffle(true);
        }
      }
    }});
  }
  if (window.YT && typeof window.YT.Player === 'function') {
    startShuffle();
  } else {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      try { if (typeof previousReady === 'function') previousReady(); }
      finally { startShuffle(); }
    };
    const api = document.createElement('script');
    api.src = 'https://www.youtube.com/iframe_api';
    api.async = true;
    document.head.append(api);
  }
})();
