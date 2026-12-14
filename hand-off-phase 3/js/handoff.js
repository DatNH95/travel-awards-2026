/* Static Phase 3 interactions, using the exported public markup. */
(() => {
  const one = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const scrollBehavior = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

  const filter = one('.gala-winners-filter');
  if (filter) {
    const summary = one('summary', filter);
    const buttons = all('.gala-filter-options button', filter);
    const cards = all('.gala-winners-grid > li');
    const check = one('.gala-filter-all .ui-icon', filter).cloneNode(true);
    const status = one('.gala-winners-heading [role=status]');
    buttons.forEach((button, index) => {
      const category = button.textContent.trim();
      button.addEventListener('click', () => {
        buttons.forEach(item => {
          one('.ui-icon', item)?.remove();
          item.setAttribute('aria-pressed', String(item === button));
        });
        button.append(check.cloneNode(true));
        cards.forEach(card => { card.hidden = index !== 0 && one('.gala-winner-category', card).textContent.trim() !== category; });
        status.textContent = `${cards.filter(card => !card.hidden).length} đề cử minh họa`;
        one('strong', summary).textContent = category;
        summary.setAttribute('aria-label', `Lọc theo hạng mục, ${category}`);
        filter.open = false;
        summary.focus();
      });
    });
    document.addEventListener('pointerdown', event => { if (!filter.contains(event.target)) filter.open = false; });
    filter.addEventListener('focusout', event => { if (event.relatedTarget && !filter.contains(event.relatedTarget)) filter.open = false; });
    filter.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !filter.open) return;
      event.preventDefault();
      filter.open = false;
      summary.focus();
    });
  }

  const more = one('#travel-glow-winners .travel-glow-more button');
  more?.addEventListener('click', () => {
    const next = all('#travel-glow-winner-list > article[hidden]').slice(0, 9);
    next.forEach(card => { card.hidden = false; });
    if (!one('#travel-glow-winner-list > article[hidden]')) more.parentElement.remove();
    if (next.length) one('h3 a', next[0]).focus();
  });

  all('.home-award-tabs[role=tablist]').forEach(list => {
    const tabs = all('[role=tab]', list);
    function select(index, focus) {
      tabs.forEach((tab, position) => {
        const selected = position === index;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
      });
      if (focus) tabs[index].focus();
    }
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(index, false));
      tab.addEventListener('keydown', event => {
        const indexByKey = { ArrowLeft: (index + tabs.length - 1) % tabs.length, ArrowRight: (index + 1) % tabs.length, Home: 0, End: tabs.length - 1 };
        if (!Object.hasOwn(indexByKey, event.key)) return;
        event.preventDefault();
        select(indexByKey[event.key], true);
      });
    });
  });

  const episodeButtons = all('.vietnam-now-episode-choice');
  const templates = all('template[data-episode]');
  const episodes = templates.map(template => JSON.parse(template.dataset.release));
  const released = (episode) => episode.publishImmediately || Date.now() >= Date.parse(`${episode.date}T${episode.time || '00:00'}:00+07:00`);
  let episodeIndex = 0;
  function showEpisode(index, scroll = false) {
    const previous = one('.vietnam-now-episode');
    const article = templates[index].content.firstElementChild.cloneNode(true);
    one('h3', article).id = 'vietnam-now-featured';
    article.setAttribute('aria-labelledby', 'vietnam-now-featured');
    const episode = episodes[index];
    const player = one('.vietnam-now-player', article);
    const shouldScroll = scroll && previous.getBoundingClientRect().top < 0;
    if (episode.driveId && released(episode) && !one('iframe', player)) {
      const frame = document.createElement('iframe');
      frame.src = `https://drive.google.com/file/d/${episode.driveId}/preview`;
      frame.title = `Vietnam Now — Tập ${episode.number}: ${episode.title}`;
      frame.allowFullscreen = true;
      player.replaceChildren(frame);
      player.classList.toggle('vietnam-now-player--portrait', Boolean(episode.portrait));
    } else if (!episode.driveId && released(episode)) {
      const label = one('.vietnam-now-poster-status', article);
      if (label) label.lastChild.textContent = ' Video đang cập nhật';
    }
    previous.replaceWith(article);
    episodeButtons.forEach((button, position) => button.setAttribute('aria-pressed', String(index === position)));
    if (shouldScroll) {
      article.focus({ preventScroll: true });
      article.scrollIntoView({ block: 'start' });
    }
  }
  if (episodeButtons.length) {
    const updateSchedule = () => {
      episodeButtons.forEach((button, index) => {
        const episode = episodes[index];
        const status = one('.vietnam-now-choice-status', button);
        if (!released(episode) || !one('time', status)) return;
        if (episode.driveId) {
          const icon = document.createElement('span');
          icon.className = 'vietnam-now-play-icon';
          icon.setAttribute('aria-hidden', 'true');
          const label = document.createElement('span');
          label.className = 'sr-only';
          label.textContent = 'Đang phát';
          status.replaceChildren(icon, label);
        } else status.textContent = 'Đang cập nhật';
        if (index === episodeIndex) showEpisode(index);
      });
    };
    episodeButtons.forEach((button, index) => button.addEventListener('click', () => {
      if (episodeIndex === index) return;
      episodeIndex = index;
      showEpisode(index, true);
    }));
    updateSchedule();
    setInterval(updateSchedule, 30_000);
  }

  function connectTrack(track, controls) {
    if (!track || controls.length !== 2) return;
    const update = () => {
      controls[0].disabled = track.scrollLeft <= 1;
      controls[1].disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
    };
    controls.forEach((button, index) => button.addEventListener('click', () => track.scrollBy({
      left: (index ? 1 : -1) * track.clientWidth, behavior: scrollBehavior(),
    })));
    track.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(track);
    update();
  }
  connectTrack(one('.travel-glow-prizes-grid'), all('.travel-glow-prize-controls button'));
  connectTrack(one('.voting-related-track'), all('.voting-related-controls button'));

  const gallery = one('.voting-detail-gallery');
  if (gallery) {
    let active = 0;
    const slides = all('.voting-gallery-slide', gallery);
    const thumbs = all('.voting-gallery-thumbnails button', gallery);
    const dialog = one('.voting-gallery-lightbox', gallery);
    const labels = slides.map((slide, index) => thumbs[index]?.getAttribute('aria-label').replace(/^Xem ảnh \d+: /, '') || slide.alt);
    function select(index) {
      active = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.dataset.active = String(active === i);
        slide.setAttribute('aria-hidden', String(active !== i));
        slide.alt = active === i ? labels[i] : '';
      });
      thumbs.forEach((thumb, i) => thumb.setAttribute('aria-pressed', String(active === i)));
      one('figure > .sr-only', gallery).textContent = `Ảnh ${active + 1} / ${slides.length}: ${labels[active]}`;
      const count = one('.voting-gallery-count', gallery);
      if (count) count.textContent = `${active + 1} / ${slides.length}`;
    }
    thumbs.forEach((thumb, index) => thumb.addEventListener('click', () => select(index)));
    one('.voting-gallery-prev', gallery)?.addEventListener('click', () => select(active - 1));
    one('.voting-gallery-next', gallery)?.addEventListener('click', () => select(active + 1));
    gallery.addEventListener('keydown', event => {
      if (dialog.open || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      select(active + (event.key === 'ArrowLeft' ? -1 : 1));
    });
    one('.voting-gallery-zoom', gallery).addEventListener('click', () => {
      all('img, .voting-gallery-credit', dialog).forEach(node => node.remove());
      const image = document.createElement('img');
      image.src = slides[active].src;
      image.alt = labels[active];
      one('h2', dialog).textContent = `Xem ảnh phóng to: ${labels[active]}`;
      dialog.append(image);
      dialog.insertAdjacentHTML('beforeend', slides[active].dataset.credit || '');
      dialog.showModal();
    });
    one('.voting-lightbox-close', dialog).addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  }
})();
