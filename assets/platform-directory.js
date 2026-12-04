(() => {
  const { platforms, domain, searchUrl } = window.tapsuPlatforms;
  const lang = window.tapsuLang;
  const labels = {
    de: {
      back: 'Zur Druckanfrage', query: term => 'Suchbegriff aus der Druckanfrage: „' + term + '“',
      native: 'Auf der Plattform suchen', web: 'Website mit Google durchsuchen'
    },
    en: {
      back: 'Back to print request', query: term => 'Search from your print request: “' + term + '”',
      native: 'Search on platform', web: 'Search this site with Google'
    },
    fi: {
      back: 'Takaisin tulostuspyyntöön', query: term => 'Tulostuspyyntösi hakusana: ”' + term + '”',
      native: 'Hae alustalta', web: 'Hae sivustolta Googlella'
    }
  }[lang];
  const query = (new URLSearchParams(location.search).get('q') || '').trim();
  const back = document.getElementById('request-link');
  const returnUrl = new URL(back.href);
  returnUrl.searchParams.set('lang', lang);
  back.textContent = '← ' + labels.back;
  if (query) {
    returnUrl.searchParams.set('q', query);
    const hint = document.getElementById('directory-query');
    hint.textContent = labels.query(query);
    hint.hidden = false;
  }
  back.href = returnUrl.href;

  function externalLink(url) {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    return anchor;
  }

  const grid = document.getElementById('directory-cards');
  for (const [index, platform] of platforms.entries()) {
    const item = document.createElement('li');
    item.className = 'directory-card';
    const website = externalLink(platform.home);
    website.className = 'directory-website';
    const source = document.createElement('div');
    source.className = 'directory-source';
    const mark = document.createElement('span');
    mark.className = 'directory-mark';
    mark.setAttribute('aria-hidden', 'true');
    mark.textContent = platform.monogram || platform.name[0];
    if (!platform.monogram) {
      const icon = new Image(32, 32);
      icon.alt = '';
      icon.onload = () => mark.replaceChildren(icon);
      icon.src = '/assets/platform-icons/' + domain(platform) + '.png';
    }
    const address = document.createElement('span');
    address.textContent = domain(platform);
    const arrow = document.createElement('span');
    arrow.className = 'directory-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    source.append(mark, address, arrow);

    const name = document.createElement('h2');
    name.id = 'platform-name-' + index;
    name.textContent = platform.name;
    const description = document.createElement('p');
    description.textContent = platform.description[lang];
    website.setAttribute('aria-labelledby', name.id);
    website.append(source, name, description);
    item.append(website);

    if (query && !platform.designTool) {
      const search = externalLink(searchUrl(platform, query));
      search.className = 'directory-search';
      search.textContent = platform.search ? labels.native : labels.web;
      search.setAttribute('aria-label', platform.name + ' · ' + search.textContent);
      item.append(search);
    }
    grid.append(item);
  }
})();
