// Staging only: marks what changed for review. Not for production.
(function () {
  var CHANGES = [
    { n: 1, set: 'veda', page: 'Home', path: '', type: 'Changed', where: 'Leadership section',
      before: '“Led by: Jonas Acquah”, with your photo and short bio only.',
      after: 'Now “Who leads the work: One team, from the data to the decisions.” You and Veda side by side. Your bio wording is the same; your title is added.' },
    { n: 2, set: 'veda', page: 'About', path: 'about/', type: 'Changed', where: 'Top of your profile',
      before: 'Label read “Background”, with no title under your name.',
      after: 'Label reads “Who leads the work”, with “Founder & Fractional CFO” under your name. The browser tab title now names you both. The rest of your profile is the same.' },
    { n: 3, set: 'veda', page: 'About', path: 'about/', type: 'New', where: 'Veda’s profile',
      before: 'Not on the site.',
      after: 'Veda’s full profile as Chief Data Officer: photo, bio, career timeline and four numbers. The bio now opens: “Veda makes sure your numbers hold up when someone tests them.” Veda’s edits (January 1): the second sentence now ends “her job has been to make the numbers stand up to auditors, regulators and executives, the decision makers”; the JPMorgan Chase entry says Vice President; the Rabobank and GE Capital entry says Director; and “Program & project management” is added to the skills. The numbers: ~$1M saved restructuring a global operation at JPMorgan Chase, with key controls kept in place; 1 yr to turn an unsatisfactory audit rating satisfactory at JPMorgan Chase; 1st data quality program built at Fifth Third Bank; 30 yrs making financial data stand up to scrutiny.' },
    { n: 4, set: 'veda', page: 'Services', path: 'services/', type: 'New', where: 'Stage 1, Foundation',
      before: 'Not on the site.',
      after: '“One definition for every key number, an owner for each, and checks that catch errors early”' },
    { n: 5, set: 'veda', page: 'Services', path: 'services/', type: 'Changed', where: 'Stage 3, Raise & negotiate',
      before: '“Prepare board meetings, audits and due diligence”',
      after: '“Prepare board meetings, audits and due diligence, with numbers you can trace back to the source”' },
    { n: 6, set: 'veda', page: 'Services', path: 'services/', type: 'New', where: 'Stage 4, Scale',
      before: 'Not on the site.',
      after: '“Data governance and controls that stand up to a buyer, bank or regulator”' },
    { n: 7, set: 'veda', page: 'Services', path: 'services/', type: 'New', where: 'How it works, above the tiers',
      before: 'Not on the site.',
      after: '“A CFO leads the work with your team. Veda, our Chief Data Officer, sets the standard for data, risk and controls on every engagement and works hands-on to put it in place. They work together, from the data to the decisions.”' },
    { n: 8, set: 'veda', page: 'FAQ', path: 'faq/', type: 'Changed', where: '“Who actually does the work?”',
      before: '“I lead the work myself and stay hands-on. When a project needs extra capacity or specialist skills, like tax or systems, I bring in trusted partners, and I remain accountable for the result.”',
      after: '“A senior CFO leads the work and stays hands-on with your team. Today that’s our founder, Jonas Acquah. Veda Bawo, our Chief Data Officer, works hands-on alongside, and holds every client’s numbers to the same standard. When a project needs specialist skills, like tax or systems, we bring in trusted partners, and we stay accountable for the result.”' },
    { n: 9, set: 'founders', page: 'Home', path: '', type: 'Changed', where: 'Who we serve',
      before: 'Spoke to founders and investors: “For the people building and backing Africa’s growth companies.”, an investor card, and a list of seven sectors.',
      after: 'Founders only: “For the founders building Africa’s growth companies.” The investor offer was already in full on Services, and the sector list was already on Africa, so both stay there.' },
    { n: 10, set: 'founders', page: 'Home', path: '', type: 'Moved', where: 'Closing section',
      before: 'Ended with a line for people who refer founders: “Know a founder building in Africa… Introduce us.”',
      after: 'The referral line is gone from Home. It now sits at the bottom of About, word for word.' },
    { n: 11, set: 'founders', page: 'About', path: 'about/', type: 'Moved', where: 'Closing section',
      before: 'This line was at the bottom of Home.',
      after: 'The referral line from Home, word for word.' },
    { n: 12, set: 'founders', page: 'FAQ', path: 'faq/', type: 'New', where: '“How much of my CFO’s time will I get?”',
      before: 'Not on the site.',
      after: '“A standard monthly engagement is typically 10 to 15 hours a week. To protect that time, each CFO usually takes on no more than two or three clients at that level. We agree your hours and fee together after a short scoping call.”' },
    { n: 13, set: 'founders', page: 'Every page', path: '', type: 'New', where: 'Menu and footer',
      before: 'Investors could only reach their section from the card on Home.',
      after: '“Investors” in the menu and “For investors & funds” in the footer, both linking to the investor section on Services. On phones, only the footer link shows, to keep the menu readable.' }
  ];
  var SETS = [
    ['veda', 'Adding Veda', 'Waiting for Veda’s OK. Marked in yellow.'],
    ['founders', 'Founders-only home page and CFO time', 'Does not depend on Veda, so it can go live first. Marked in blue.']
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
    '.rv-list h1{margin:0 0 8px;font-size:32px}.rv-list h2{font-size:24px;margin:36px 0 4px}.rv-list h3{font-size:18px;margin:0 0 8px}.rv-list article{border-left:4px solid #E0A800}.rv-list .rv-founders{border-left-color:#2F6FDE}.rv-list p{margin:6px 0}';
  css.textContent +=
    '.rv-on .rv-founders[data-review],.rv-on [data-review-link]{outline-color:#2F6FDE}' +
    '.rv-on [data-review-link]{outline:2px dashed #2F6FDE;outline-offset:3px}' +
    '.rv-on .rv-founders .rv-note{background:#E6EEFC;border-left-color:#2F6FDE}';
  document.head.appendChild(css);

  var list = document.getElementById('review-list');
  if (list) {
    SETS.forEach(function (set) {
      list.appendChild(el('h2', 'rv-set', set[1])); list.appendChild(el('p', '', set[2]));
      CHANGES.filter(function (c) { return c.set === set[0]; }).forEach(function (c) {
        var a = el('article', 'rv-' + c.set), h = el('h3');
        h.appendChild(link(c.n + '. ' + c.page + ': ' + c.where, root + c.path + (c.n === 13 ? '' : '#rv-' + c.n)));
        a.appendChild(h);
        [['Before: ', c.before], ['After: ', c.after]].forEach(function (r) {
          var p = el('p'); p.appendChild(el('b', '', r[0])); p.appendChild(document.createTextNode(r[1])); a.appendChild(p);
        });
        list.appendChild(a);
      });
    });
    return;
  }

  document.querySelectorAll('[data-review]').forEach(function (t) {
    var c = CHANGES[t.getAttribute('data-review') - 1], note = el('div', 'rv-note');
    t.classList.add('rv-' + c.set);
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
  bar.appendChild(el('span', '', 'Staging preview. ' + (here ? here + (here === 1 ? ' change' : ' changes') + ' marked on this page' : 'No content changes on this page') + ', plus the new Investors links. Yellow: Veda. Blue: founders-only home and CFO time.'));
  bar.appendChild(link('Before and after list', root + 'review/'));
  var b = el('button'); b.type = 'button';
  function draw() { document.body.classList.toggle('rv-on', on); b.textContent = on ? 'Hide markers' : 'Show markers'; }
  b.addEventListener('click', function () { on = !on; try { localStorage.setItem('rv', on ? 'on' : 'off'); } catch (e) {} draw(); });
  bar.appendChild(b); document.body.insertBefore(bar, document.body.firstChild); draw();
  if (/^#rv-\d+$/.test(location.hash)) { var g = document.getElementById(location.hash.slice(1)); if (g) g.scrollIntoView(); }
})();
