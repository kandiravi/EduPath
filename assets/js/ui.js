/* EduPath: interface layer on top of app.js.
   Courses page, home page widgets, site search, page titles, focus handling.
   Uses globals from app.js: EDUPATH, show, tr, tpl, esc, CAREERS, COURSE_ROWS, NICHE_COURSES, NICHE_AREAS, REGI, CRE_ROWS, DIR, CR. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var icon = function (n, c) { return '<svg class="icon ' + (c || '') + '" aria-hidden="true"><use href="#icon-' + n + '"/></svg>'; };

  /* ---------- settings to edit ---------- */
  // Add the real addresses and the icons appear in the footer. Empty entries stay hidden, so there is never a dead link.
  var SOCIAL = { youtube: '', linkedin: '', x: '', telegram: '' };

  /* ---------- translations for the text this layer adds (drafts, not yet reviewed by a native speaker) ---------- */
  Object.assign(I18N_HI, {
    'Courses': 'पाठ्यक्रम', 'Career guidance': 'करियर मार्गदर्शन', 'Resources': 'संसाधन', 'All resources': 'सभी संसाधन', 'FAQs': 'सामान्य सवाल', 'About EduPath': 'EduPath के बारे में', 'Privacy': 'गोपनीयता', 'Terms of use': 'उपयोग की शर्तें', 'Support': 'सहायता', 'COURSE': 'पाठ्यक्रम',
    'Degree and postgraduate courses by field': 'क्षेत्र के अनुसार डिग्री और स्नातकोत्तर पाठ्यक्रम', 'Routes, institutions, compare': 'रास्ते, संस्थान, तुलना', 'Six questions, careers by category': 'छह सवाल, श्रेणी के अनुसार करियर', 'Deadlines, parent digest, tools': 'समय-सीमाएँ, अभिभावक सारांश, टूल', 'Common questions answered': 'आम सवालों के जवाब', 'Write to EduPath, report a problem': 'EduPath को लिखें, समस्या बताएँ',
    'Search EduPath': 'EduPath में खोजें', 'Close search': 'खोज बंद करें', 'Search courses, careers, institutions and pages': 'पाठ्यक्रम, करियर, संस्थान और पेज खोजें', 'Pages': 'पेज', 'Institutions': 'संस्थान',
    'Your Learning. Our Guidance.': 'आपकी पढ़ाई। हमारा मार्गदर्शन।', 'Turn Your Education Goals into a': 'अपने शिक्षा के लक्ष्यों को बनाइए', 'Bright Future': 'उज्ज्वल भविष्य', 'Get personalised course recommendations, career guidance and expert support, all in one place.': 'अपने लिए सुझाए गए पाठ्यक्रम, करियर मार्गदर्शन और विशेषज्ञ सहायता, सब एक जगह।',
    'Start your journey': 'शुरुआत करें', 'Try the demo': 'डेमो देखें', 'Trusted by 2M+ learners worldwide': 'दुनिया भर के 20 लाख+ विद्यार्थियों का भरोसा', 'Sample figures': 'उदाहरण के आँकड़े', 'Sample stories': 'उदाहरण की कहानियाँ',
    'Find the right course': 'सही पाठ्यक्रम चुनें', 'Plan your career': 'करियर की योजना बनाएँ', 'Choose where to study': 'पढ़ने की जगह चुनें', 'Personalised learning paths': 'आपके लिए बने रास्ते', 'Track your progress in real time': 'अपनी प्रगति देखते रहें', 'Get expert career guidance': 'विशेषज्ञ करियर मार्गदर्शन', 'Explore top institutions': 'संस्थान देखें',
    'Made for the class of 2030': '2030 के बैच के लिए बना', '“idk what to do after 12th”': '“12वीं के बाद क्या करूँ, पता नहीं” को', 'Explore courses': 'पाठ्यक्रम देखें', 'Find the right course for your goals': 'अपने लक्ष्य के लिए सही पाठ्यक्रम चुनें', 'From school to higher studies: explore courses that fit your aspirations.': 'स्कूल से उच्च शिक्षा तक: अपनी पसंद के पाठ्यक्रम देखें।', 'Browse all courses': 'सभी पाठ्यक्रम देखें',
    'Your learning journey': 'आपकी पढ़ाई का सफ़र', 'Plan. Prepare. Achieve.': 'योजना। तैयारी। सफलता।', 'A complete learning ecosystem to help you achieve your academic and career goals.': 'पढ़ाई और करियर के लक्ष्य पाने में मदद के लिए सब कुछ एक साथ।', 'Personalised guidance': 'आपके लिए मार्गदर्शन', 'Exam windows and reminders': 'परीक्षा की अवधियाँ और रिमाइंडर', 'Expert counselling': 'विशेषज्ञ परामर्श', 'Start free plan': 'मुफ़्त योजना शुरू करें', 'Your progress': 'आपकी प्रगति', '{n} of {m} steps done': '{m} में से {n} कदम पूरे', 'See what opens next': 'आगे क्या खुलेगा, देखें', 'Get career insights': 'करियर की जानकारी लें',
    'Three ways in': 'तीन तरीक़े', 'Compare': 'तुलना', 'Coverage': 'कवरेज', 'Student stories': 'विद्यार्थियों की कहानियाँ', 'Real students. Real success.': 'असली विद्यार्थी। असली सफलता।', 'See how EduPath has helped learners achieve their dreams.': 'देखिए EduPath ने विद्यार्थियों की कैसे मदद की।',
    'Ready to take the next step?': 'अगला कदम उठाने के लिए तैयार हैं?', 'Start your journey towards a brighter future with EduPath.': 'EduPath के साथ बेहतर भविष्य की ओर बढ़िए।', 'Get started free': 'मुफ़्त शुरू करें',
    'All': 'सभी', 'More': 'और', 'Engineering': 'इंजीनियरिंग', 'Medical': 'मेडिकल', 'Data Science': 'डेटा साइंस', 'Business': 'बिज़नेस', 'Arts & Humanities': 'कला और मानविकी', 'Law': 'क़ानून', 'Design & Hospitality': 'डिज़ाइन और हॉस्पिटैलिटी', 'Civil Services': 'सिविल सेवा', 'Science & Environment': 'विज्ञान और पर्यावरण', 'Explore': 'देखें',
    'Show all {n} states': 'सभी {n} राज्य दिखाएँ', 'Show fewer states': 'कम राज्य दिखाएँ', 'Show all {n}': 'सभी {n} दिखाएँ',
    'Search courses': 'पाठ्यक्रम खोजें', 'All levels': 'सभी स्तर', 'After Class 12': '12वीं के बाद', 'Postgraduate': 'स्नातकोत्तर', 'See institutes': 'संस्थान देखें', 'No institute list yet': 'अभी संस्थानों की सूची नहीं है', '{n} courses': '{n} पाठ्यक्रम', 'No course matches. Try another word or field.': 'कोई पाठ्यक्रम नहीं मिला। दूसरा शब्द या क्षेत्र आज़माएँ।'
  });
  var T2 = {
    te: { 'Courses': 'కోర్సులు', 'Career guidance': 'కెరీర్ మార్గదర్శనం', 'Resources': 'వనరులు', 'All resources': 'అన్ని వనరులు', 'FAQs': 'తరచుగా అడిగే ప్రశ్నలు', 'Privacy': 'గోప్యత', 'Terms of use': 'వినియోగ నిబంధనలు', 'About EduPath': 'EduPath గురించి', 'Get started': 'ప్రారంభించండి', 'Support': 'సహాయం', 'Search EduPath': 'EduPathలో వెతకండి' },
    es: { 'Courses': 'Cursos', 'Career guidance': 'Orientación profesional', 'Resources': 'Recursos', 'All resources': 'Todos los recursos', 'FAQs': 'Preguntas frecuentes', 'Privacy': 'Privacidad', 'Terms of use': 'Condiciones de uso', 'About EduPath': 'Acerca de EduPath', 'Get started': 'Empezar', 'Support': 'Ayuda', 'Search EduPath': 'Buscar en EduPath' },
    fr: { 'Courses': 'Formations', 'Career guidance': 'Orientation', 'Resources': 'Ressources', 'All resources': 'Toutes les ressources', 'FAQs': 'Questions fréquentes', 'Privacy': 'Confidentialité', 'Terms of use': "Conditions d'utilisation", 'About EduPath': "À propos d'EduPath", 'Get started': 'Commencer', 'Support': 'Aide', 'Search EduPath': 'Rechercher dans EduPath' },
    ar: { 'Courses': 'الدورات', 'Career guidance': 'الإرشاد المهني', 'Resources': 'الموارد', 'All resources': 'كل الموارد', 'FAQs': 'الأسئلة الشائعة', 'Privacy': 'الخصوصية', 'Terms of use': 'شروط الاستخدام', 'About EduPath': 'عن EduPath', 'Get started': 'ابدأ', 'Support': 'الدعم', 'Search EduPath': 'ابحث في EduPath' }
  };
  Object.keys(T2).forEach(function (l) { Object.keys(T2[l]).forEach(function (k) { if (!I18N_T2[l][k]) I18N_T2[l][k] = T2[l][k]; }); });

  /* ---------- courses: one list built from the app's own course data ---------- */
  var CATS = [['engineering', 'Engineering'], ['medical', 'Medical'], ['data-science', 'Data Science'], ['business', 'Business'], ['arts', 'Arts & Humanities'], ['law', 'Law'], ['design', 'Design & Hospitality'], ['science', 'Science & Environment'], ['civil', 'Civil Services']];
  var STREAM = { 'Technology and engineering': 'engineering', 'Medical and healthcare sciences': 'medical', 'Business, finance and management': 'business', 'Law and humanities': 'arts', 'Design, applied sciences and hospitality': 'design' };
  var AREA = ['engineering', 'science', 'business', 'medical', 'arts'];
  function catsOf(name, base) {
    var c = [base];
    if (/data|artificial|\bAI\b|quantum|computer|computing/i.test(name)) c.push('data-science');
    if (/law|LL\.?[BM]/i.test(name)) c = ['law'];
    if (/design|UI\/UX|game/i.test(name) && base !== 'design') c.push('design');
    if (/forensic|biotech/i.test(name)) c.push('science');
    if (/political/i.test(name)) c.push('civil');
    return c;
  }
  var COURSES = COURSE_ROWS.map(function (r, i) { return { id: 'ug' + i, level: 'ug', name: r[1], desc: r[2], dir: r[3], group: r[0], cats: catsOf(r[1], STREAM[r[0]]) }; })
    .concat(NICHE_COURSES.map(function (c) { return { id: c.id, level: 'pg', name: c.name, desc: c.desc, dir: 'N', course: c.id, group: NICHE_AREAS[c.area], cats: catsOf(c.name, AREA[c.area]) }; }));
  // the photo cards from the approved landing page, plus the fields that had a filter but no card
  var FEATURED = [
    { id: 'jee', cat: 'engineering', t: 'Engineering (JEE)', d: 'Prepare for JEE with expert guidance.', img: 'course-engineering.jpg', alt: 'Modern engineering college campus' },
    { id: 'neet', cat: 'medical', t: 'Medical (NEET)', d: 'Crack NEET with the right strategy.', img: 'course-medical.jpg', alt: 'Blue stethoscope' },
    { id: 'dsai', cat: 'data-science', t: 'Data Science & AI', d: 'Build future-ready skills.', img: 'course-data-science.jpg', alt: 'Laptop showing code on a desk' },
    { id: 'upsc', cat: 'civil', t: 'UPSC (Civil Services)', d: 'Dream. Prepare. Achieve.', img: 'course-upsc.jpg', alt: 'Lion Capital emblem at sunrise' },
    { id: 'biz', cat: 'business', t: 'Business & Finance', d: 'BBA, B.Com, Economics and Actuarial Science.', ic: 'trend' },
    { id: 'hum', cat: 'arts', t: 'Arts & Humanities', d: 'Psychology, Journalism and Political Science.', ic: 'chat' },
    { id: 'law', cat: 'law', t: 'Law', d: 'Integrated law degrees and newer LL.M. courses.', ic: 'check-circle' },
    { id: 'des', cat: 'design', t: 'Design & Hospitality', d: 'Architecture, design and hotel management.', ic: 'grid' }];
  var CO = { q: '', cat: '', level: '' }, homeCat = '';
  var has = function (id) { return EDUPATH.isShortlisted('course:' + id); };
  var mark = function (id, name) { return '<button type="button" class="bookmark" data-save="' + id + '" aria-pressed="' + has(id) + '" aria-label="' + esc(tr('Shortlist') + ': ' + name) + '">' + icon('bookmark', 'icon--sm') + '</button>'; };
  function chips(cur, attr, list) { return [['', 'All']].concat(list).map(function (c) { return '<button type="button" class="filter-chip' + (c[0] === cur ? ' is-active' : '') + '" ' + attr + '="' + c[0] + '" aria-pressed="' + (c[0] === cur) + '">' + esc(tr(c[1])) + '</button>'; }).join(''); }

  function renderHomeCourses() {
    $('homeChips').innerHTML = chips(homeCat, 'data-homecat', CATS.filter(function (c) { return FEATURED.some(function (f) { return f.cat === c[0]; }); })) + '<button type="button" class="filter-chip" data-go="courses">' + esc(tr('More')) + ' ' + icon('chevron-right', 'icon--xs') + '</button>';
    $('homeCourses').innerHTML = FEATURED.filter(function (f) { return !homeCat || f.cat === homeCat; }).map(function (f) {
      return '<article class="course-card card"><div class="course-card__media' + (f.img ? '' : ' course-card__media--art') + '">' + (f.img ? '<img src="' + ((window.EDUPATH_IMG || {})[f.img] || 'assets/img/' + f.img) + '" alt="' + esc(f.alt) + '" width="478" height="172" loading="lazy">' : icon(f.ic)) + mark(f.id, f.t) + '</div><div class="course-card__body"><h3 class="course-card__title">' + esc(f.t) + '</h3><p class="course-card__text">' + esc(f.d) + '</p><button type="button" class="course-card__link" data-go="courses/' + f.cat + '" aria-label="' + esc(tr('Explore') + ': ' + f.t) + '">' + esc(tr('Explore')) + ' ' + icon('arrow-right', 'icon--sm') + '</button></div></article>'; }).join('');
  }
  function renderCourses() {
    $('coChips').innerHTML = chips(CO.cat, 'data-cocat', CATS);
    document.querySelectorAll('[data-colevel]').forEach(function (b) { var on = b.dataset.colevel === CO.level; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    var q = CO.q.trim().toLowerCase();
    var L = COURSES.filter(function (c) { return (!CO.cat || c.cats.indexOf(CO.cat) > -1) && (!CO.level || c.level === CO.level) && (!q || (c.name + ' ' + c.desc + ' ' + c.group).toLowerCase().indexOf(q) > -1); });
    $('coCount').textContent = tpl('{n} courses', { n: L.length });
    var civil = CO.cat === 'civil' ? '<article class="co-card"><span class="co-k">' + esc(tr('CAREER')) + '</span><h2>' + esc(tr('Civil Servant')) + '</h2><p>Civil services are open to graduates of any field. See the route in and the exam it needs.</p><div class="co-act"><button type="button" class="smallbtn" data-career="civilServant">' + esc(tr('Careers')) + '</button></div></article>' : '';
    $('coList').innerHTML = civil + L.map(function (c) {
      return '<article class="co-card"><span class="co-k">' + esc(tr(c.level === 'ug' ? 'After Class 12' : 'Postgraduate')) + '</span><h2>' + esc(c.name) + '</h2>' + mark(c.id, c.name) + '<p>' + esc(c.desc) + '</p><div class="co-act">' + (c.dir ? '<button type="button" class="smallbtn" data-inst="' + c.id + '">' + esc(tr('See institutes')) + '</button>' : esc(tr('No institute list yet'))) + '</div></article>'; }).join('') + (L.length || civil ? '' : '<div class="co-empty">' + esc(tr('No course matches. Try another word or field.')) + '</div>');
  }
  function save(id) {
    var c = COURSES.filter(function (x) { return x.id === id; })[0], f = FEATURED.filter(function (x) { return x.id === id; })[0]; if (!c && !f) return;
    var cat = c ? c.cats[0] : f.cat;
    EDUPATH.toggleShortlist({ id: 'course:' + id, type: 'course', label: c ? c.name : f.t, sub: CATS.filter(function (x) { return x[0] === cat; })[0][1], sub2: cat, trackId: null, nodeId: null, view: 'courses' }, 'shell');
  }
  function openDirectory(o) { DIR.cat = o.cat || ''; DIR.course = o.course || ''; DIR.state = ''; DIR.q = o.q || ''; show('directory'); }
  function openCareer(q) { ['status', 'field', 'route', 'interest'].forEach(function (k) { CR[k].clear(); }); CR.q = q; $('crSearch').value = q; show('careers'); }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-save],[data-homecat],[data-cocat],[data-colevel],[data-inst],[data-career].smallbtn,[data-slide],[data-scroll],#coChecks,#covMore'); if (!t) return; var d = t.dataset, keep = null;
    if (d.save) { save(d.save); keep = '[data-save="' + d.save + '"]'; }
    else if (d.homecat !== undefined) { homeCat = d.homecat; renderHomeCourses(); keep = '[data-homecat="' + homeCat + '"]'; }
    else if (d.cocat !== undefined) { CO.cat = d.cocat; renderCourses(); keep = '[data-cocat="' + CO.cat + '"]'; }
    else if (d.colevel !== undefined) { CO.level = d.colevel; renderCourses(); }
    else if (d.inst) { var c = COURSES.filter(function (x) { return x.id === d.inst; })[0]; openDirectory({ cat: c.dir, course: c.course }); }
    else if (d.career) openCareer(CAREERS.filter(function (x) { return x.id === d.career; })[0].name);
    else if (d.slide) { var tk = $('testimonial-track'), card = tk.querySelector('.testimonial'); tk.scrollBy({ left: (d.slide === 'next' ? 1 : -1) * (card.offsetWidth + 16), behavior: 'smooth' }); }
    else if (d.scroll) { show('home'); setTimeout(function () { $(d.scroll).scrollIntoView(); }, 60); }
    else if (t.id === 'coChecks') openDirectory({ cat: 'C' });
    else if (t.id === 'covMore') { covAll = !covAll; trimCoverage(); }
    if (keep) { var v = document.querySelector('.view.on ' + keep); if (v) v.focus({ preventScroll: true }); }
  });
  $('coQ').addEventListener('input', function (e) { CO.q = e.target.value; renderCourses(); });

  /* ---------- home: live progress, and a shorter state list ---------- */
  function renderProgress() {
    var steps = appSteps(), all = steps.length, n = steps.filter(function (x) { return EDUPATH.state.done.has(x.k); }).length;
    var p = Math.round(n / all * 100); $('homeRing').style.setProperty('--value', p); $('homePct').textContent = p + '%'; $('homeSteps').textContent = tpl('{n} of {m} steps done', { n: n, m: all });
  }
  var covAll = false, COV_SHOW = 15;
  function trimCoverage() {
    var g = document.querySelector('#covRoot .cov-grid'); if (!g) return; var tiles = g.querySelectorAll('.cov-tile');
    tiles.forEach(function (x, i) { x.hidden = !covAll && i >= COV_SHOW; });
    var b = $('covMore'); if (!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'covMore'; b.className = 'btn-ghost more-states'; b.setAttribute('data-keep', ''); g.appendChild(b); }
    b.setAttribute('aria-expanded', covAll); b.textContent = covAll ? tr('Show fewer states') : tpl('Show all {n} states', { n: tiles.length });
  }
  var _cov = renderCoverage; renderCoverage = function () { var r = _cov.apply(this, arguments); trimCoverage(); return r; };

  /* ---------- directory: long state lists open with eight rows (a search always shows every match) ---------- */
  var DIR_SHOW = 8, _dirList = dirList;
  dirList = function () {
    var html = _dirList.apply(this, arguments); if (DIR.q || html.indexOf('dir-rows') < 0) return html;
    var t = document.createElement('template'); t.innerHTML = html;
    t.content.querySelectorAll('ul.dir-rows').forEach(function (ul) {
      var n = ul.children.length; if (n <= DIR_SHOW + 2) return;
      ul.classList.add('is-short');
      var b = document.createElement('button'); b.type = 'button'; b.className = 'smallbtn dir-more'; b.setAttribute('data-dirmore', ''); b.setAttribute('data-keep', ''); b.textContent = tpl('Show all {n}', { n: n }); ul.after(b);
    });
    return t.innerHTML;
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-dirmore]'); if (!b) return;
    var ul = b.previousElementSibling, next = ul.children[DIR_SHOW]; ul.classList.remove('is-short'); b.remove();
    next.tabIndex = -1; next.focus({ preventScroll: true });
  });

  /* ---------- stories: the arrows show only when there is something to scroll to ---------- */
  function syncArrows() { var tk = $('testimonial-track'); if (!tk || !tk.clientWidth) return; var on = tk.scrollWidth > tk.clientWidth + 4; document.querySelectorAll('[data-slide]').forEach(function (b) { b.hidden = !on; }); }
  addEventListener('resize', syncArrows); EDUPATH.subscribe(syncArrows); requestAnimationFrame(syncArrows);

  /* ---------- header button: staff and institution users see Sign out, not Sign in ---------- */
  function staffOn() { return !RM.off && ['guest', 'family'].indexOf(rmRole()) < 0; }
  function syncAuth() { if (!staffOn()) return; $('authLbl').textContent = tr('Sign out'); $('authBtn').setAttribute('aria-label', tr('Sign out')); $('authBtn').classList.remove('on'); }
  var _auth = renderAuthChrome; renderAuthChrome = function () { _auth.apply(this, arguments); syncAuth(); };
  var _rmR = rmRender; rmRender = function () { var r = _rmR.apply(this, arguments); renderAuthChrome(); return r; };
  $('authBtn').addEventListener('click', function (e) { if (staffOn()) { e.stopImmediatePropagation(); rmSwitch('__guest'); } }, true);

  /* ---------- site search ---------- */
  var dlg = $('searchDlg'), gq = $('gsQ'), gl = $('gsList'), hits = [], cur = 0, back = null;
  var PAGES = [['home', 'Home', 'Start here'], ['start', 'Get started', 'Six questions, a ranked route'], ['courses', 'Courses', 'Degree and postgraduate courses by field'], ['explorer', 'Pathway Explorer', 'The four routes side by side'], ['reactor', 'Pathway Reactor', 'Seats, scholarships, round tracker, full map'], ['app', 'App concept', 'The phone-sized preview'], ['careers', 'Careers', 'Browse by field, route and interest'], ['directory', 'Institution directory', 'Details read from official websites'], ['compare', 'Compare institutions', 'Two to four side by side'], ['institution', 'Dhruva College of Management', 'Example institution page'], ['deadlines', 'Deadlines', 'Exam windows, reminders, calendar file'], ['digest', 'Parent digest', 'A printable summary for the family'], ['apply', 'Apply to an institution', 'Search, apply and track'], ['applications', 'My applications', 'Where each one stands'], ['notices', 'Notices', 'Alerts and replies'], ['signin', 'Sign in or register', 'Account'], ['account', 'Account', 'Profile, family, consent, privacy'], ['resources', 'Resources', 'Planning tools in one place'], ['faq', 'FAQs', 'Short answers to common questions'], ['help', 'Help and counselling', 'Report a problem, ask for a session'], ['suggest', 'Suggest details', 'Add a missing institution'], ['instportal', 'Institution portal', 'For institutions'], ['about', 'About EduPath', ''], ['privacy', 'Privacy', ''], ['terms', 'Terms of use', '']];
  function find(q) {
    q = q.trim().toLowerCase(); var ok = function (s) { return !q || q.split(/\s+/).every(function (w) { return s.toLowerCase().indexOf(w) > -1; }); }, out = [];
    var add = function (g, L, n) { L.slice(0, n).forEach(function (x) { x.g = g; out.push(x); }); };
    var pages = PAGES.filter(function (p) { return ok(p[1] + ' ' + tr(p[1]) + ' ' + p[2]); }).map(function (p) { return { t: tr(p[1]), s: tr(p[2]), go: function () { show(p[0]); } }; });
    if (!q) { add('Pages', pages, 8); return out; }
    add('Courses', COURSES.filter(function (c) { return ok(c.name + ' ' + c.desc); }).map(function (c) { return { t: c.name, s: tr(c.level === 'ug' ? 'After Class 12' : 'Postgraduate'), go: function () { CO.cat = ''; CO.level = ''; CO.q = c.name; $('coQ').value = c.name; show('courses'); } }; }), 5);
    add('Careers', CAREERS.filter(function (c) { return !c.retired && ok([c.name, c.desc, tr(c.name)].concat(c.alias).join(' ')); }).map(function (c) { return { t: tr(c.name), s: tr(c.desc), go: function () { openCareer(c.name); } }; }), 5);
    var seen = {}, inst = REGI().map(function (i) { return { n: i.name, c: i.city, s: i.state, cat: '' }; }).concat(CRE_ROWS.map(function (r) { return { n: r.name, c: r.city, s: r.state, cat: r.cat }; })).filter(function (i) { var k = String(i.n).toLowerCase(); if (!i.n || seen[k] || !ok(i.n + ' ' + i.c + ' ' + i.s)) return false; return (seen[k] = 1); });
    add('Institutions', inst.map(function (i) { return { t: i.n, s: [i.c, i.s].filter(Boolean).join(', '), go: function () { openDirectory({ cat: i.cat, q: i.n }); } }; }), 7);
    add('Pages', pages, 6);
    add('FAQs', Array.from(document.querySelectorAll('#faqList details')).filter(function (d) { return ok(d.textContent); }).map(function (d) { return { t: d.querySelector('summary').textContent, s: '', go: function () { show('faq'); d.open = true; d.scrollIntoView({ block: 'center' }); d.querySelector('summary').focus(); } }; }), 4);
    return out;
  }
  function drawHits() {
    var g = ''; gl.innerHTML = hits.length ? hits.map(function (h, i) { var head = h.g !== g ? '<h3 role="presentation">' + esc(tr(g = h.g)) + '</h3>' : ''; return head + '<button type="button" role="option" tabindex="-1" id="gs' + i + '" data-hit="' + i + '" aria-selected="' + (i === cur) + '" class="' + (i === cur ? 'is-cur' : '') + '"><b>' + esc(h.t) + '</b>' + (h.s ? '<span>' + esc(h.s) + '</span>' : '') + '</button>'; }).join('') : '<p>No matches. Try a course, a career, a college or a city.</p>';
    if (hits.length) { gq.setAttribute('aria-activedescendant', 'gs' + cur); $('gs' + cur).scrollIntoView({ block: 'nearest' }); } else gq.removeAttribute('aria-activedescendant');
  }
  function openSearch() { back = document.activeElement; dlg.hidden = false; gq.value = ''; cur = 0; hits = find(''); drawHits(); gq.focus(); }
  function closeSearch(silent) { if (dlg.hidden) return; dlg.hidden = true; if (!silent && back && back.focus) back.focus(); }
  function run(i) { var h = hits[i]; if (!h) return; closeSearch(true); h.go(); }
  $('searchBtn').addEventListener('click', openSearch); $('gsClose').addEventListener('click', function () { closeSearch(); });
  gq.addEventListener('input', function () { cur = 0; hits = find(gq.value); drawHits(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) { closeSearch(); return; } var b = e.target.closest('[data-hit]'); if (b) run(+b.dataset.hit); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { e.stopPropagation(); closeSearch(); }
    else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && hits.length) { e.preventDefault(); cur = (cur + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length; drawHits(); }
    else if (e.key === 'Enter' && e.target === gq) { e.preventDefault(); run(cur); }
    else if (e.key === 'Tab') { e.preventDefault(); (e.target === gq ? $('gsClose') : gq).focus(); }
  });
  document.addEventListener('keydown', function (e) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement && document.activeElement.tagName);
    if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing)) { e.preventDefault(); openSearch(); }
  });

  /* ---------- every page change: title, skip link, courses category from the address ---------- */
  function afterShow() {
    var v = currentView; document.title = (v === 'home' ? 'EduPath | Your Learning Journey' : tr(VIEW_LABEL[v]) + ' | EduPath');
    var sl = $('skipLink'); if (sl) sl.setAttribute('href', '#view-' + v);
  }
  var _show = show; show = function (view, sub) {
    if (view === 'courses' && sub !== undefined) { CO.q = ''; $('coQ').value = ''; CO.level = ''; CO.cat = CATS.some(function (c) { return c[0] === sub; }) ? sub : ''; }
    var r = _show.apply(this, arguments); if (currentView === 'courses') renderCourses(); afterShow(); return r;
  };
  $('skipLink').addEventListener('click', function (e) { e.preventDefault(); var m = $('view-' + currentView); m.tabIndex = -1; m.focus(); m.scrollIntoView(); });

  /* ---------- shortlist drawer: keep keyboard focus inside, give it back on close ---------- */
  var drawer = $('shortDrawer'), dBack = null; drawer.setAttribute('role', 'dialog'); drawer.setAttribute('aria-modal', 'true');
  var _od = openDrawer; $('shortBtn').addEventListener('click', function () { dBack = $('shortBtn'); });
  new MutationObserver(function () { if (!drawer.classList.contains('on') && dBack) { var b = dBack; dBack = null; if (drawer.contains(document.activeElement) || document.activeElement === document.body) b.focus(); } }).observe(drawer, { attributes: true, attributeFilter: ['class'] });
  drawer.addEventListener('keydown', function (e) { if (e.key !== 'Tab') return; var f = Array.from(drawer.querySelectorAll('button:not(:disabled),a[href],input,select')).filter(function (x) { return x.offsetParent; }); if (!f.length) return; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } });

  /* ---------- header height, used by the sticky offsets and the Reactor frame ---------- */
  function measure() { var s = $('rmSub'), h = $('topnav').offsetHeight + (s && s.offsetParent !== null ? s.offsetHeight : 0); document.documentElement.style.setProperty('--shell-h', h + 'px'); }
  if (window.ResizeObserver) { var ro = new ResizeObserver(measure); ro.observe($('topnav')); ro.observe($('rmSub')); } window.addEventListener('resize', measure); measure();

  /* ---------- footer ---------- */
  $('year').textContent = new Date().getFullYear();
  var so = Object.keys(SOCIAL).filter(function (k) { return SOCIAL[k]; }); if (so.length) { $('social').hidden = false; $('social').innerHTML = so.map(function (k) { return '<li><a href="' + esc(SOCIAL[k]) + '" target="_blank" rel="noopener" aria-label="' + k + '">' + icon(k, 'icon--lg') + '</a></li>'; }).join(''); }

  /* ---------- start ---------- */
  function refresh() { renderHomeCourses(); renderProgress(); if (currentView === 'courses') renderCourses(); }
  EDUPATH.subscribe(refresh); refresh(); renderCoverage(); rmRender();
  if (EDUPATH.state.lang !== 'en') applyLang();
  var h = location.hash.slice(1).split('/'); if (h[0] === 'courses') show('courses', h[1]); else afterShow();
})();
