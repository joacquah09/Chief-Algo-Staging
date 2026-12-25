// Staging only: marks what changed for review. Not for production.
(function () {
  var CHANGES = [
    { n: 1, page: 'Home', path: '', type: 'Changed', where: 'Leadership section',
      before: '“Led by: Jonas Acquah”, with your photo and short bio only.',
      after: 'Now “Who leads the work: One team, from the data to the decisions.” You and Veda side by side. Your bio wording is the same; your title is added.' },
    { n: 2, page: 'About', path: 'about/', type: 'Changed', where: 'Top of your profile',
      before: 'Label read “Background”, with no title under your name.',
      after: 'Label reads “Who leads the work”, with “Founder & Fractional CFO” under your name. The browser tab title now names you both. The rest of your profile is the same.' },
    { n: 3, page: 'About', path: 'about/', type: 'New', where: 'Veda’s profile',
      before: 'Not on the site.',
      after: 'Veda’s full profile as Chief Data Officer: photo, bio, career timeline and five numbers.' },
    { n: 4, page: 'Services', path: 'services/', type: 'New', where: 'Stage 1, Foundation',
      before: 'Not on the site.',
      after: '“One definition for every key number, an owner for each, and checks that catch errors early”' },
    { n: 5, page: 'Services', path: 'services/', type: 'Changed', where: 'Stage 3, Raise & negotiate',
      before: '“Prepare board meetings, audits and due diligence”',
      after: '“Prepare board meetings, audits and due diligence, with numbers you can trace back to the source”' },
    { n: 6, page: 'Services', path: 'services/', type: 'New', where: 'Stage 4, Scale',
      before: 'Not on the site.',
      after: '“Data governance and controls that stand up to a buyer, bank or regulator”' },
    { n: 7, page: 'Services', path: 'services/', type: 'New', where: 'How it works, above the tiers',
      before: 'Not on the site.',
      after: '“A CFO leads the work with your team. Veda, our Chief Data Officer, sets the standard for data, risk and controls on every engagement and works hands-on to put it in place. They work together, from the data to the decisions.”' },
    { n: 8, page: 'FAQ', path: 'faq/', type: 'Changed', where: '“Who actually does the work?”',
      before: '“I lead the work myself and stay hands-on. When a project needs extra capacity or specialist skills, like tax or systems, I bring in trusted partners, and I remain accountable for the result.”',
      after: '“A senior CFO leads the work and stays hands-on with your team. Today that’s our founder, Jonas Acquah. Veda Bawo, our Chief Data Officer, works hands-on alongside, and holds every client’s numbers to the same standard. When a project needs specialist skills, like tax or systems, we bring in trusted partners, and we stay accountable for the result.”' }
  ];
  var root = new URL('../', document.currentScript.src).href;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function link(text, href) { var a = el('a', '', text); a.href = href; return a; }

  var css = el('style');
  css.textContent =
    '.rv-bar{background:#FFE58A;color:#2B2B2B;font:600 15px/1.5 Lato,Arial,sans-serif;padding:12px 20px;display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center;justify-content:center}' +
    '.rv-bar a,.rv-list a{color:#2B2B2B;text-decoration:underline}' +
    '.rv-bar button{font:inherit;padding:5px 14px;border-radius:999px;border:1px solid #2B2B2B;background:#fff;color:#2B2B2B;cursor:pointer}' +
    '.rv-on [data-review]{outline:3px dashed #E0A800;outline-offset:4px;scroll-margin-top:110px}' +
    '.rv-on section[data-review]{outline-offset:-8px}' +
    '.rv-on li[data-review]{outline-width:2px;outline-offset:0}' +
    '.rv-note{display:none}' +
    '.rv-on .rv-note{display:block;background:#FFF6D6;color:#2B2B2B;border-left:4px solid #E0A800;border-radius:6px;padding:10px 14px;margin:10px 0;font:400 14px/1.5 Lato,Arial,sans-serif;text-align:left}' +
    '.rv-on section[data-review]>.rv-note{max-width:1092px;margin:0 auto 28px}' +
    '.rv-list{max-width:960px;margin:0 auto;padding:40px 20px;font:400 16px/1.55 Lato,Arial,sans-serif;color:#2B2B2B}' +
    '.rv-list article{border:1px solid #E3E3E3;border-radius:12px;padding:18px 22px;margin:14px 0}' +
    '.rv-list h1{margin:0 0 8px;font-size:32px}.rv-list h2{font-size:18px;margin:0 0 8px}.rv-list p{margin:6px 0}';
  document.head.appendChild(css);

  var list = document.getElementById('review-list');
  if (list) {
    CHANGES.forEach(function (c) {
      var a = el('article'), h = el('h2');
      h.appendChild(link(c.n + '. ' + c.page + ': ' + c.where, root + c.path + '#rv-' + c.n));
      a.appendChild(h);
      [['Before: ', c.before], ['After: ', c.after]].forEach(function (r) {
        var p = el('p'); p.appendChild(el('b', '', r[0])); p.appendChild(document.createTextNode(r[1])); a.appendChild(p);
      });
      list.appendChild(a);
    });
    return;
  }

  document.querySelectorAll('[data-review]').forEach(function (t) {
    var c = CHANGES[t.getAttribute('data-review') - 1], note = el('div', 'rv-note');
    note.appendChild(el('b', '', c.n + '. ' + c.type.toUpperCase() + '. '));
    note.appendChild(document.createTextNode(c.type === 'New' ? 'This was not on the site before.' : 'Before: ' + c.before));
    t.id = t.id || 'rv-' + c.n;
    if (t.id !== 'rv-' + c.n) { var s = el('span'); s.id = 'rv-' + c.n; t.insertBefore(s, t.firstChild); }
    if (t.tagName === 'DETAILS') t.open = true;
    if (t.classList.contains('bio-head')) t.parentNode.insertBefore(note, t.nextSibling);
    else if (t.tagName === 'SECTION') t.insertBefore(note, t.firstChild);
    else t.appendChild(note);
  });

  var bar = el('div', 'rv-bar'), here = document.querySelectorAll('[data-review]').length, on = true;
  try { on = localStorage.getItem('rv') !== 'off'; } catch (e) {}
  bar.appendChild(el('span', '', 'Staging preview. ' + (here ? here + (here === 1 ? ' change' : ' changes') + ' marked on this page.' : 'No changes on this page.')));
  bar.appendChild(link('Before and after list', root + 'review/'));
  var b = el('button'); b.type = 'button';
  function draw() { document.body.classList.toggle('rv-on', on); b.textContent = on ? 'Hide markers' : 'Show markers'; }
  b.addEventListener('click', function () { on = !on; try { localStorage.setItem('rv', on ? 'on' : 'off'); } catch (e) {} draw(); });
  bar.appendChild(b); document.body.insertBefore(bar, document.body.firstChild); draw();
  if (/^#rv-\d+$/.test(location.hash)) { var g = document.getElementById(location.hash.slice(1)); if (g) g.scrollIntoView(); }
})();
