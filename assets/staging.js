(()=>{const root=document.documentElement;const path=location.pathname.toLowerCase();const params=new URLSearchParams(location.search);const langs=['de','en','fi'];let stored;try{stored=localStorage.getItem('tapsu-lang')}catch{}const slugs={de:'/3d-druck/filament-auswahl/',en:'/3d-druck/filament-selection/',fi:'/3d-druck/filamenttivalikoima/'};
const legacySlugs={de:'/filamentkarte/',en:'/filament-chart/',fi:'/filamenttikartta/'};
const normalize=value=>value.replace(/\/$/,'');
const catalogueLang=langs.find(code=>[slugs[code],legacySlugs[code]].some(url=>normalize(url)===normalize(path)));
const requestPath='/3d-druck/druckanfrage/';
const projectsPath='/3d-druck/projekte/';
const isRequest=[requestPath,'/druckanfrage/'].some(url=>normalize(url)===normalize(path));
const isProjects=[projectsPath,'/projekte/'].some(url=>normalize(url)===normalize(path));
const lang=catalogueLang??(langs.includes(params.get('lang'))?params.get('lang'):langs.includes(stored)?stored:'de');window.tapsuLang=lang;try{localStorage.setItem('tapsu-lang',lang)}catch{}root.lang=lang;let theme;try{theme=localStorage.getItem('tapsu-theme')}catch{}root.dataset.theme=theme==='dark'||theme==='light'?theme:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
window.tapsuSetLang=l=>{try{localStorage.setItem('tapsu-lang',l)}catch{}const u=new URL(location.href);if(catalogueLang)u.pathname=slugs[l];else u.searchParams.set('lang',l);location.href=u.href;};
let catalog;window.tapsuCatalog=()=>catalog??=(fetch('/data/filaments.json').then(r=>{if(!r.ok)throw Error('catalogue unavailable');return r.json()}).then(async rows=>{try{const r=await fetch('/api/catalogue');if(r.ok){const d=await r.json();const map=new Map((d.overrides||[]).map(x=>[x.key,x]));return rows.map(x=>{const o=map.get(x.typ+'|'+x.code);return o?{...x,status:o.status,orderedQty:o.ordered_qty}:x})}}catch{}return rows}));
document.addEventListener('DOMContentLoaded',()=>{root.lang=lang;const names={
  de:['Startseite','Filament-Auswahl','Druckanfrage','Projekte','Kontakte','Impressum','Datenschutz','Administration'],
  en:['Home','Filament selection','Print request','Projects','Contact','Legal notice','Privacy','Administration'],
  fi:['Etusivu','Filamenttivalikoima','Tulostuspyyntö','Projektit','Yhteystiedot','Sivuston tiedot','Tietosuoja','Hallinta']
}[lang];
const urls=['/',slugs[lang],requestPath,projectsPath,'/kontakt/','/impressum/','/datenschutz/','/admin/'];
const current=(i)=>i===1?!!catalogueLang:i===2?isRequest:i===3?isProjects:normalize(path)===normalize(urls[i]);
const a=(i)=>{
  const link=document.createElement('a');
  link.href=urls[i]+(i===1?'':'?lang='+lang);
  link.textContent=names[i];
  if(current(i))link.setAttribute('aria-current','page');
  return link;
};
const n=document.getElementById('tapsu-navigation');
if(n){
  n.setAttribute('role','navigation');
  n.setAttribute('aria-label',{de:'Hauptnavigation',en:'Main navigation',fi:'Päävalikko'}[lang]);
  const group=document.createElement('details');
  group.className='stage-dropdown';
  const label=document.createElement('summary');
  label.textContent={de:'3D-Druck',en:'3D printing',fi:'3D-tulostus'}[lang];
  const items=document.createElement('div');
  items.append(a(2),a(1),a(3));
  group.append(label,items);
  n.append(a(0),group,a(4));
  document.addEventListener('pointerdown',event=>{if(!group.contains(event.target))group.open=false});
  group.addEventListener('keydown',event=>{if(event.key==='Escape'&&group.open){group.open=false;label.focus()}});
  const previousHeader=path==='/'?document.querySelector('.wrap > header'):n.previousElementSibling;
  if(catalogueLang){
    previousHeader?.querySelectorAll('.brandline,.language-nav').forEach(element=>element.classList.add('stage-replaced-header'));
  }else if(previousHeader?.tagName==='HEADER'){
    if(isRequest){
      const shortcuts=previousHeader.querySelector('nav');
      const requestContent=document.getElementById('home');
      if(shortcuts&&requestContent){
        shortcuts.classList.add('stage-request-shortcuts');
        requestContent.prepend(shortcuts);
      }
    }
    previousHeader.remove();
  }
  const header=document.createElement('div');
  header.className='stage-site-header';
  header.setAttribute('role','banner');
  const top=document.createElement('div');
  top.className='stage-header-top';
  const logo=document.createElement('img');
  logo.className='stage-header-logo';
  logo.src='/assets/site-header-logo.png';
  logo.alt='tapsu';
  const options=document.createElement('div');
  options.className='stage-header-options';
  const languages=document.createElement('nav');
  languages.className='languages';
  languages.setAttribute('aria-label','Sprache / Language / Kieli');
  for(const l of langs){
    const languageButton=document.createElement('button');
    languageButton.type='button';
    languageButton.dataset.lang=l;
    languageButton.textContent=l.toUpperCase();
    languageButton.setAttribute('aria-pressed',String(l===lang));
    languageButton.onclick=()=>window.tapsuSetLang(l);
    languages.append(languageButton);
  }
  options.append(languages);
  top.append(logo,options);
  header.append(top,n);
  document.body.prepend(header);
  if(path==='/')document.body.classList.add('stage-shared-home');
  const button=document.createElement('button');
  button.type='button';
  button.className='stage-theme theme-toggle';
  const renderTheme=()=>{
    const dark=root.dataset.theme==='dark';
    const labels={de:['Dunkelmodus aktivieren','Hellmodus aktivieren'],en:['Enable dark mode','Enable light mode'],fi:['Ota tumma tila käyttöön','Ota vaalea tila käyttöön']};
    button.textContent=dark?'☀':'☾';
    button.title=labels[lang][Number(dark)];
    button.setAttribute('aria-label',button.title);
    button.setAttribute('aria-pressed',String(dark));
  };
  button.onclick=()=>{
    theme=root.dataset.theme==='dark'?'light':'dark';
    root.dataset.theme=theme;
    try{localStorage.setItem('tapsu-theme',theme)}catch{}
    renderTheme();
  };
  renderTheme();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',event=>{
    if(theme==='dark'||theme==='light')return;
    root.dataset.theme=event.matches?'dark':'light';
    renderTheme();
  });
  options.append(button);

}
if(catalogueLang){
  const title=document.querySelector('.cataloghero h1, h1');
  if(title)title.textContent=names[1];
  document.title=names[1]+' · tapsu';
}
const footer=document.getElementById('tapsu-footer');if(footer)for(let i=5;i<8;i++)footer.append(a(i));if(params.get('stock')==='1'&&document.getElementById('status')?.tagName==='SELECT'){document.getElementById('status').value='Vorhanden';document.getElementById('status').dispatchEvent(new Event('change'))}if(isRequest&&lang!=='de'){const note=document.createElement('p');note.textContent=lang==='en'?'The request form is currently in German.':'Tulostuspyyntölomake on toistaiseksi saksankielinen.';note.className='stage-badge';n?.after(note)}});})();