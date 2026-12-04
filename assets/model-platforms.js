(() => {
  const platforms = [
    {
      name: 'MakerWorld', home: 'https://makerworld.com/',
      search: 'https://makerworld.com/en/search/models?keyword={q}',
      description: {
        de: 'Druckmodelle mit passenden Druckprofilen aus der Bambu-Lab-Community.',
        en: 'Explore models and matching print profiles from the Bambu Lab community.',
        fi: 'Bambu Labin yhteisön 3D-malleja ja niihin sopivia tulostusprofiileja.'
      }
    },
    {
      name: 'Printables', home: 'https://www.printables.com/',
      search: 'https://www.printables.com/search/models?q={q}',
      description: {
        de: 'Druckvorlagen, thematische Sammlungen und Modelle aus Designwettbewerben.',
        en: 'Discover printable models, themed collections and design contest entries.',
        fi: 'Tulostettavia malleja, teemakokoelmia ja suunnittelukilpailujen töitä.'
      }
    },
    {
      name: 'Thingiverse', home: 'https://www.thingiverse.com/',
      search: 'https://www.thingiverse.com/search?q={q}&type=things',
      description: {
        de: 'Modelle aus der Maker-Community und Remixes bestehender Entwürfe.',
        en: 'Find community-made models and remixes of existing designs.',
        fi: 'Harrastajien tekemiä malleja ja muunnelmia aiemmista malleista.'
      }
    },
    {
      name: 'Thangs', home: 'https://thangs.com/',
      search: 'https://thangs.com/search/{q}?scope=all',
      description: {
        de: '3D-Modelle entdecken und die Arbeiten einzelner Designer durchstöbern.',
        en: 'Discover 3D models and browse the work of individual designers.',
        fi: 'Löydä 3D-malleja ja tutustu yksittäisten suunnittelijoiden töihin.'
      }
    },
    {
      name: 'Cults3D', home: 'https://cults3d.com/',
      search: 'https://cults3d.com/en/search?q={q}',
      description: {
        de: 'Marktplatz für 3D-Druckdateien, von praktischen Bauteilen bis zu Figuren.',
        en: 'A marketplace for 3D printing files, from functional parts to figurines.',
        fi: '3D-tulostustiedostojen kauppapaikka käyttöosista pienoishahmoihin.'
      }
    },
    {
      name: 'MyMiniFactory', home: 'https://www.myminifactory.com/',
      description: {
        de: 'Druckbare Miniaturen, Tabletop-Figuren und Gelände für den Spieltisch.',
        en: 'Browse printable miniatures, tabletop figures and gaming terrain.',
        fi: 'Tulostettavia miniatyyrejä, pelihahmoja ja maastoa pöytäpeleihin.'
      }
    },
    {
      name: 'Creality Cloud', home: 'https://www.crealitycloud.com/',
      description: {
        de: 'Druckmodelle und Modellsammlungen aus der Creality-Community.',
        en: 'Explore 3D print models and collections from the Creality community.',
        fi: 'Crealityn yhteisön julkaisemia tulostusmalleja ja mallikokoelmia.'
      }
    },
    {
      name: 'MakerOnline', home: 'https://www.makeronline.com/',
      description: {
        de: 'Modelle, Ideen und Designwettbewerbe aus der Anycubic-Community.',
        en: 'Models, project ideas and design contests from the Anycubic community.',
        fi: 'Anycubic-yhteisön malleja, projekti-ideoita ja suunnittelukilpailuja.'
      }
    },
    {
      name: 'YouMagine', home: 'https://youmagine.com/',
      description: {
        de: 'Modelle für den 3D-Druck entdecken, darunter Teile für den RC-Modellbau.',
        en: 'Explore printable designs, including parts for radio-controlled models.',
        fi: 'Tulostettavia malleja ja osia esimerkiksi radio-ohjattaviin pienoismalleihin.'
      }
    },
    {
      name: 'Pinshape', home: 'https://pinshape.com/',
      description: {
        de: '3D-Druckvorlagen aus der Community für Haushalt, Hobby und Spiele.',
        en: 'Browse community print designs for the home, hobbies and games.',
        fi: 'Yhteisön tulostusmalleja kotiin, harrastuksiin ja peleihin.'
      }
    },
    {
      name: 'GrabCAD', home: 'https://grabcad.com/library', monogram: 'GC',
      description: {
        de: 'CAD-Bibliothek mit technischen Bauteilen und Baugruppen.',
        en: 'A CAD library of engineering parts and assemblies.',
        fi: 'CAD-kirjasto teknisille osille ja kokoonpanoille.'
      }
    },
    {
      name: 'Sketchfab', home: 'https://sketchfab.com/',
      description: {
        de: '3D-Modelle direkt im Browser drehen und aus der Nähe ansehen.',
        en: 'Rotate 3D models in the browser and inspect their details.',
        fi: 'Tarkastele ja pyöritä 3D-malleja suoraan selaimessa.'
      }
    },
    {
      name: 'Yeggi', home: 'https://www.yeggi.com/',
      description: {
        de: 'Suchmaschine für druckbare Modelle aus verschiedenen 3D-Bibliotheken.',
        en: 'Search for printable models across multiple 3D model libraries.',
        fi: 'Hae tulostettavia malleja useista 3D-mallikirjastoista.'
      }
    },
    {
      name: 'STLFinder', home: 'https://www.stlfinder.com/',
      description: {
        de: 'Plattformübergreifende Suche nach STL-Dateien und weiteren 3D-Modellen.',
        en: 'Find STL files and other 3D models across different platforms.',
        fi: 'Etsi STL-tiedostoja ja muita 3D-malleja eri alustoilta.'
      }
    },
    {
      name: 'MakerLab', home: 'https://makerworld.com/en/makerlab', designTool: true,
      description: {
        de: 'Mit den Werkzeugen von MakerWorld eigene Druckmodelle im Browser gestalten.',
        en: 'Create your own printable designs in the browser with MakerWorld’s tools.',
        fi: 'Luo omia tulostettavia malleja selaimessa MakerWorldin työkaluilla.'
      }
    }
  ];

  const aliases = {
    'schmuckkästchen': 'jewelry box', schmuck: 'jewelry', aufbewahrung: 'storage',
    werkzeug: 'tool', werkstatt: 'workshop', halter: 'holder', spielzeug: 'toy',
    dekoration: 'decoration', vase: 'vase', pflanzentopf: 'planter'
  };

  function translate(query) {
    const term = query.trim();
    return Object.hasOwn(aliases, term.toLowerCase()) ? aliases[term.toLowerCase()] : term || '3d printable models';
  }

  function domain(platform) {
    return new URL(platform.home).hostname.replace(/^www\./, '');
  }

  function searchUrl(platform, query) {
    if (platform.designTool) return platform.home;
    const term = translate(query);
    if (platform.search) return platform.search.replace('{q}', encodeURIComponent(term));
    const search = new URL('https://www.google.com/search');
    search.searchParams.set('q', 'site:' + domain(platform) + ' ' + term);
    return search.href;
  }

  window.tapsuPlatforms = { platforms, domain, translate, searchUrl };
})();
