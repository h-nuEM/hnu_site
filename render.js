// Reads content/<page>.md and places its text into the page layout.
// The words live in the .md files. This file only decides where each piece goes.

(function () {
  const main = document.querySelector('main');
  const page = main.dataset.page;

  fetch('content/' + page + '.md')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(function (md) {
      const box = document.createElement('div');
      box.innerHTML = marked.parse(md);
      layouts[page](box, main);
      openPapersInNewWindow(main);
      if (location.hash) {
        const target = document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView();
      }
    })
    .catch(function () {
      main.innerHTML = '<p class="load-error">This page could not be loaded.</p>';
    });

  // ---------- Small helpers ----------

  function el(tag, cls) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    return e;
  }

  // "AI for laser processing" becomes "ai-for-laser-processing", for links like #ai-for-laser-processing.
  function slug(text) {
    return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  // Splits the page into groups, each starting at a heading of the given level.
  // Whatever comes before the first such heading is returned as "before".
  function splitAt(nodes, tag) {
    const before = [];
    const groups = [];
    nodes.forEach(function (n) {
      if (n.tagName === tag) groups.push({ heading: n, body: [] });
      else if (groups.length) groups[groups.length - 1].body.push(n);
      else before.push(n);
    });
    return { before: before, groups: groups };
  }

  // A paragraph made of links and nothing else, like the two links under the home bio.
  function onlyLinks(n) {
    if (n.tagName !== 'P' || !n.querySelector('a')) return false;
    return Array.from(n.childNodes).every(function (c) {
      return c.tagName === 'A' || (c.nodeType === 3 && !c.textContent.trim());
    });
  }

  // A paragraph that opens with a link, like "[Paper title](url) · SPIE, 2026".
  function startsWithLink(n) {
    return n.tagName === 'P' && n.firstChild && n.firstChild.tagName === 'A';
  }

  // A paragraph holding an image, with an optional *caption* on the line below it.
  function toFigure(p) {
    const fig = el('figure');
    fig.append(p.querySelector('img'));
    const em = p.querySelector('em');
    if (em) {
      const cap = el('figcaption');
      cap.innerHTML = em.innerHTML;
      fig.append(cap);
    }
    return fig;
  }

  function openPapersInNewWindow(root) {
    root.querySelectorAll('a[href^="http"]').forEach(function (a) {
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  // Dark band with the page title, then a light band with the rest.
  function plainPage(box, main) {
    const nodes = Array.from(box.children);
    const top = el('section', 'page-top');
    const body = el('section', 'page-body');
    const inner = el('div', 'inner');
    body.append(inner);
    nodes.forEach(function (n) {
      if (n.tagName === 'H1') top.append(n);
      else inner.append(n);
    });
    main.append(top, body);
    return inner;
  }

  // ---------- One layout per page ----------

  const layouts = {

    home: function (box, main) {
      const parts = splitAt(Array.from(box.children), 'H2');

      // Opening: name, bio and the links under it, over the hero image.
      const hero = el('section', 'hero');
      const bio = el('div', 'hero-bio');
      const actions = el('div', 'hero-actions');
      parts.before.forEach(function (n) {
        if (n.tagName === 'H1') hero.append(n);
        else if (onlyLinks(n)) actions.append.apply(actions, n.querySelectorAll('a'));
        else bio.append(n);
      });
      hero.append(bio, actions);
      main.append(hero);

      // Each "## " heading starts a band. A band with "### " projects is light, a band of plain text is dark.
      parts.groups.forEach(function (g) {
        const sec = el('section', 'wrap');
        sec.id = slug(g.heading.textContent);
        sec.append(g.heading);
        const projects = splitAt(g.body, 'H3');
        if (projects.groups.length) {
          sec.classList.add('projects');
          sec.append.apply(sec, projects.before);
          projects.groups.forEach(function (p) {
            const art = el('article');
            art.id = slug(p.heading.textContent);
            const text = el('div');
            text.append(p.heading);
            const figures = [];
            p.body.forEach(function (n) {
              if (n.tagName === 'P' && n.querySelector('img')) figures.push(toFigure(n));
              else if (startsWithLink(n)) {
                const f = el('footer');
                f.append.apply(f, Array.from(n.childNodes));
                text.append(f);
              }
              else text.append(n);
            });
            art.append.apply(art, [text].concat(figures));
            sec.append(art);
          });
        } else {
          sec.classList.add('text-band');
          sec.append.apply(sec, g.body);
        }
        main.append(sec);
      });
    },

    about: function (box, main) {
      const parts = splitAt(Array.from(box.children), 'H2');

      // Opening: everything before the first "## " heading. The image becomes the portrait beside the quote.
      const intro = el('section', 'about-intro');
      const text = el('div');
      let portrait = null;
      parts.before.forEach(function (n) {
        const img = n.tagName === 'P' && n.querySelector('img');
        if (img) portrait = img;
        else text.append(n);
      });
      intro.append(text);
      if (portrait) intro.append(portrait);

      // Each "## " heading becomes a column on the light band.
      const facts = el('section', 'about-facts');
      const cols = el('div', 'cols');
      parts.groups.forEach(function (g) {
        const col = el('div');
        col.append.apply(col, [g.heading].concat(g.body));
        cols.append(col);
      });
      facts.append(cols);
      main.append(intro, facts);
    },

    news: function (box, main) {
      const parts = splitAt(Array.from(box.children), 'H2');
      const top = el('section', 'page-top');
      top.append.apply(top, parts.before);
      const list = el('section', 'page-body');
      const inner = el('div', 'inner');

      // Each "## " heading is one news item. Its *date* line goes in the left column.
      parts.groups.forEach(function (g) {
        const entry = el('article', 'entry');
        const date = el('p', 'date');
        const text = el('div');
        text.append(g.heading);
        g.body.forEach(function (n) {
          const onlyItalic = n.tagName === 'P' && n.children.length === 1 &&
            n.firstElementChild.tagName === 'EM' && n.textContent.trim() === n.firstElementChild.textContent.trim();
          if (onlyItalic && !date.textContent) date.textContent = n.textContent.trim();
          else text.append(n);
        });
        entry.append(date, text);
        inner.append(entry);
      });
      list.append(inner);
      main.append(top, list);
    },

    contact: function (box, main) {
      const inner = plainPage(box, main);
      // The line "[form]" in contact.md marks where the form goes. The form itself is in contact.html.
      const marker = Array.from(inner.children).find(function (n) { return n.textContent.trim() === '[form]'; });
      const form = document.getElementById('contact-form').content.cloneNode(true);
      if (marker) {
        let next = marker.nextElementSibling;
        while (next) { next.classList.add('contact-note'); next = next.nextElementSibling; }
        marker.replaceWith(form);
      } else {
        inner.append(form);
      }
    },

    thanks: function (box, main) {
      plainPage(box, main);
    }
  };
})();
