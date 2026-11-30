(function () {
  const cfg = window.SITE_CONFIG || {};
  const cats = window.PLAYLISTS || [];
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  // Inactive tab panel: stays in the layout (keeps the height) but is invisible and unreachable
  const setOff = (p, off) => {
    p.classList.toggle('off', off);
    p.inert = off;
  };
  // Left/right arrow keys move between the tabs of a tab row
  const arrowKeys = (list, btns, select) =>
    list.addEventListener('keydown', (e) => {
      const i = btns.indexOf(document.activeElement);
      if (i < 0 || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
      const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + btns.length) % btns.length;
      btns[n].focus();
      select(n);
    });

  $('year').textContent = new Date().getFullYear();

  // IMDb
  const imdb = $('imdbLink');
  if (cfg.imdb) imdb.href = cfg.imdb;
  else imdb.hidden = true;

  // Spotify profile
  const spotify = $('spotifyLink');
  if (cfg.spotifyUser) spotify.href = 'https://open.spotify.com/user/' + encodeURIComponent(cfg.spotifyUser);
  else spotify.hidden = true;

  // LinkedIn
  const linkedin = $('linkedinLink');
  if (cfg.linkedin) linkedin.href = cfg.linkedin;
  else linkedin.hidden = true;

  // Pinterest
  const pinterest = $('pinterestLink');
  if (cfg.pinterest) pinterest.href = cfg.pinterest;
  else pinterest.hidden = true;

  // ── Playlists: one shared player + every list as a chip ──
  const player = $('player');
  const embed = (id) => 'https://open.spotify.com/embed/playlist/' + id + '?theme=0';
  let activeChip = null;

  function play(id, chip, scroll) {
    player.src = embed(id);
    if (activeChip) activeChip.setAttribute('aria-pressed', 'false');
    activeChip = chip || null;
    if (activeChip) activeChip.setAttribute('aria-pressed', 'true');
    if (scroll) {
      const r = player.getBoundingClientRect();
      if (r.top < 0 || r.bottom > window.innerHeight) {
        player.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  const total = cats.reduce((n, c) => n + c.groups.reduce((m, g) => m + g.items.length, 0), 0);
  $('plCount').textContent = total;

  const tabs = $('plTabs');
  const panels = $('plPanels');
  panels.classList.add('tabStack');
  const tabBtns = [];
  let firstChip = null;

  cats.forEach((cat, ci) => {
    const count = cat.groups.reduce((m, g) => m + g.items.length, 0);
    const btn = el('button', 'plTab');
    btn.type = 'button';
    btn.id = 'tab-' + cat.key;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-controls', 'panel-' + cat.key);
    btn.append(el('span', cat.short ? 'plTabLong' : null, cat.label));
    if (cat.short) btn.append(el('span', 'plTabShort', cat.short));
    btn.append(el('span', 'plTabCount', String(count)));
    tabs.appendChild(btn);
    tabBtns.push(btn);

    const panel = el('div', cat.titled ? 'plPanel titled' : 'plPanel'); // titled: the covers carry the name
    panel.id = 'panel-' + cat.key;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', btn.id);

    // Groups (decades, moods…) are a second row of tabs; only one group's chips show at a time
    const subTabs = el('div', 'plSubTabs');
    subTabs.setAttribute('role', 'tablist');
    subTabs.setAttribute('aria-label', cat.label + ' groups');
    const groups = el('div', 'tabStack');
    const subBtns = [];
    let startGroup = 0;

    cat.groups.forEach((g, gi) => {
      const sb = el('button', 'plSubTab');
      sb.type = 'button';
      sb.id = 'tab-' + cat.key + '-' + gi;
      sb.setAttribute('role', 'tab');
      sb.setAttribute('aria-controls', 'panel-' + cat.key + '-' + gi);
      sb.append(el('span', null, g.title), el('span', 'plTabCount', String(g.items.length)));
      subTabs.appendChild(sb);
      subBtns.push(sb);

      const chips = el('div', 'plCovers');
      chips.id = 'panel-' + cat.key + '-' + gi;
      chips.setAttribute('role', 'tabpanel');
      chips.setAttribute('aria-labelledby', sb.id);
      g.items.forEach(([id, name, cover]) => {
        // Cover + name; the button is pressed while its playlist is in the player
        const chip = el('button', 'plCover');
        chip.type = 'button';
        const art = el('img');
        art.src = 'https://i.scdn.co/image/' + cover;
        art.alt = '';
        art.loading = 'lazy';
        art.decoding = 'async';
        chip.append(art, el('span', 'plCoverName', name.replace(/^[^\p{L}\p{N}]+\s+/u, ''))); // the cover shows the mood: caption drops the emoji
        chip.setAttribute('aria-pressed', 'false');
        chip.title = (cat.key === 'mixes' ? name : g.title + ' · ' + name) + ' — play';
        chip.addEventListener('click', () => play(id, chip, true));
        chips.appendChild(chip);
        if (id === cfg.firstPlaylist) {
          firstChip = chip;
          startGroup = gi;
        }
      });
      groups.appendChild(chips);
    });

    const selectGroup = (i) => {
      subBtns.forEach((b, j) => b.setAttribute('aria-selected', String(i === j)));
      [...groups.children].forEach((p, j) => setOff(p, i !== j));
    };
    subBtns.forEach((b, i) => b.addEventListener('click', () => selectGroup(i)));
    arrowKeys(subTabs, subBtns, selectGroup);
    selectGroup(startGroup);

    panel.append(subTabs, groups);
    panels.appendChild(panel);

    btn.addEventListener('click', () => select(ci));
  });

  // Followed artists (most-liked first) as the last tab, drawn exactly like the IMDb people
  if ((cfg.artists || []).length) {
    const btn = el('button', 'plTab');
    btn.type = 'button';
    btn.id = 'tab-artists';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-controls', 'panel-artists');
    btn.append(el('span', null, 'Artists'), el('span', 'plTabCount', String(cfg.artists.length)));
    tabs.appendChild(btn);
    const i = tabBtns.push(btn) - 1;
    btn.addEventListener('click', () => select(i));

    const panel = el('div', 'people plPanel');
    panel.id = 'panel-artists';
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', btn.id);
    cfg.artists.forEach((ar) => {
      const a = el('a', 'person');
      a.href = 'https://open.spotify.com/artist/' + ar.id;
      const frame = el('span', 'personFrame');
      const pic = el('img');
      pic.src = 'https://i.scdn.co/image/' + ar.photo;
      pic.alt = ar.name;
      pic.loading = 'lazy';
      pic.decoding = 'async';
      frame.appendChild(pic);
      const name = el('span', 'personName', ar.name);
      if (/[ıİğĞşŞ]/.test(ar.name)) name.lang = 'tr';
      a.append(frame, name);
      panel.appendChild(a);
    });
    panels.appendChild(panel);
  }

  function select(i) {
    tabBtns.forEach((b, j) => b.setAttribute('aria-selected', String(i === j)));
    [...panels.children].forEach((p, j) => setOff(p, i !== j));
    // Artists link out to Spotify, so on wide screens they take the player's place (it keeps playing)
    panels.parentElement.classList.toggle('noPlayer', panels.children[i].id === 'panel-artists');
  }
  arrowKeys(tabs, tabBtns, select);

  if (cats.length) {
    select(0);
    const firstId = cfg.firstPlaylist || cats[0].groups[0].items[0][0];
    play(firstId, firstChip, false);
  }

  // ── IMDb: favourite titles (posters) + lists ──
  const img = (id, w) => 'https://m.media-amazon.com/images/M/' + id + '._V1_QL75_UX' + w + '_.jpg';
  const poster = (id, alt, w) => {
    const i = el('img');
    i.src = img(id, w);
    i.alt = alt;
    i.loading = 'lazy';
    i.decoding = 'async';
    return i;
  };

  const favs = $('favs');
  (cfg.favorites || []).forEach((f) => {
    const a = el('a', 'poster');
    a.href = 'https://www.imdb.com/title/' + f.id + '/';
    a.dataset.type = f.type; // phones: films on the top row, TV on the bottom
    const frame = el('span', 'posterFrame');
    frame.appendChild(poster(f.poster, f.title + ' poster', 300));
    frame.appendChild(el('span', 'posterType', f.type));
    a.append(frame, el('span', 'posterTitle', f.title), el('span', 'posterMeta', f.years));
    favs.appendChild(a);
  });

  const people = $('people');
  (cfg.people || []).forEach((p) => {
    const a = el('a', 'person');
    a.href = 'https://www.imdb.com/name/' + p.id + '/';
    const frame = el('span', 'personFrame');
    frame.appendChild(poster(p.photo, p.name, 200));
    const name = el('span', 'personName', p.name);
    if (/[ıİğĞşŞ]/.test(p.name)) name.lang = 'tr';
    a.append(frame, name);
    people.appendChild(a);
  });

  const lists = $('imdbLists');
  (cfg.lists || []).forEach((l) => {
    const a = el('a', 'imdbList');
    a.href = 'https://www.imdb.com/list/' + l.id + '/';
    const stack = el('span', 'coverStack');
    l.covers.slice(0, 3).forEach((c) => stack.appendChild(poster(c, '', 200)));
    const info = el('span', 'listInfo');
    const title = el('span', 'listTitle', l.title);
    if (l.lang) title.lang = a.dataset.lang = l.lang; // 'tr': uppercase gives İ, not I; also sorts last on mobile
    info.append(title);
    a.append(stack, info, el('span', 'listArrow', '↗'));
    lists.appendChild(a);
  });

  // Titles / Lists / Artists as tabs, same look as the playlist tabs; empty ones are skipped
  const imdbTabs = $('imdbTabs');
  const imdbPanels = [favs, lists, people].filter((p) => p.children.length);
  // Stack the panels in one box so switching tabs doesn't change the section's height
  const imdbStack = el('div', 'tabStack');
  favs.before(imdbStack);
  imdbStack.append(favs, lists, people);
  const imdbBtns = imdbPanels.map((panel) => {
    const b = el('button', 'plTab');
    b.type = 'button';
    b.id = 'tab-' + panel.id;
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', panel.id);
    b.append(el('span', null, panel.dataset.tab), el('span', 'plTabCount', String(panel.children.length)));
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', b.id);
    imdbTabs.appendChild(b);
    return b;
  });
  [favs, lists, people].forEach((p) => (p.hidden = !imdbPanels.includes(p)));
  const showImdb = (i) => {
    imdbBtns.forEach((b, j) => b.setAttribute('aria-selected', String(i === j)));
    imdbPanels.forEach((p, j) => setOff(p, i !== j));
  };
  imdbBtns.forEach((b, i) => b.addEventListener('click', () => showImdb(i)));
  arrowKeys(imdbTabs, imdbBtns, showImdb);
  imdbTabs.hidden = !imdbBtns.length;
  if (imdbBtns.length) showImdb(0);

  // The Music tabs take the Film & TV tabs' height, so both Artists grids line up the same
  new ResizeObserver(() => (panels.style.minHeight = imdbStack.getBoundingClientRect().height + 'px')).observe(imdbStack);

  // ── Pinterest boards: same cards as the IMDb lists ──
  const boards = $('boards');
  (cfg.boards || []).forEach((b) => {
    const a = el('a', 'imdbList');
    a.href = 'https://www.pinterest.com/macrotus/' + b.slug + '/';
    const stack = el('span', 'coverStack boardStack');
    b.covers.slice(0, 3).forEach((c) => {
      const i = el('img');
      i.src = 'https://i.pinimg.com/236x/' + c;
      i.alt = '';
      i.loading = 'lazy';
      i.decoding = 'async';
      stack.appendChild(i);
    });
    const info = el('span', 'listInfo');
    const title = el('span', 'listTitle', b.title);
    if (/[ıİğĞşŞ]/.test(b.title)) title.lang = 'tr';
    info.append(title, el('span', 'listMeta', b.pins + (b.pins === 1 ? ' pin' : ' pins')));
    a.append(stack, info, el('span', 'listArrow', '↗'));
    boards.appendChild(a);
  });
  boards.hidden = !boards.children.length;

  // Back to top: fixed bottom-right, shows once you scroll; clears #section / ?params from the URL
  const toTop = $('toTop');
  const showTop = () => (toTop.hidden = window.scrollY < 400);
  window.addEventListener('scroll', showTop, { passive: true });
  showTop();
  toTop.addEventListener('click', () => {
    history.replaceState(null, '', location.pathname);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Every outside link opens in a new tab (in-page #anchors stay put)
  document.querySelectorAll('a[href^="http"]').forEach((a) => {
    a.target = '_blank';
    a.rel = 'noopener';
  });
})();
