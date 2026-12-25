/* EduPath: themed dropdown lists and tooltips. Used by the app and by the Pathway Reactor.
   Every <select> stays a real <select>: its options, value, label and change events are untouched, so page code needs no changes.
   This file only replaces the list the browser would open. It works for selects added later, because it listens on the document. */
(function () {
  'use strict';
  var pop, list, sel = null, opts = [], cur = -1, typed = '', typedAt = 0, touch = null;

  function usable(t) { return t && t.nodeType === 1 && t.tagName === 'SELECT' && !t.multiple && !(t.size > 1) && !t.disabled; }
  function make(tag, cls, text) { var e = document.createElement(tag); e.className = cls; if (text != null) e.textContent = text; return e; }
  function build() {
    pop = make('div', 'dd'); pop.hidden = true; list = make('div', 'dd__list'); list.id = 'ddList'; list.tabIndex = -1; list.setAttribute('role', 'listbox');
    pop.appendChild(list); document.body.appendChild(pop);
    list.addEventListener('keydown', onListKey);
    list.addEventListener('mousemove', function (e) { var o = e.target.closest('.dd__opt'); if (o) mark(opts.indexOf(o), false); });
    list.addEventListener('click', function (e) { var o = e.target.closest('.dd__opt'); if (o) choose(opts.indexOf(o)); });
    list.addEventListener('blur', function () { setTimeout(function () { if (sel && document.activeElement !== list) close(false); }, 0); });
  }
  // the name a screen reader says: the field's own label, or the nearest text that acts as one
  function nameOf(s) {
    var by = s.getAttribute('aria-labelledby'), l = by && document.getElementById(by.split(' ')[0]); if (s.getAttribute('aria-label')) return s.getAttribute('aria-label');
    if (!l) l = s.labels && s.labels[0];
    if (l) { var c = l.cloneNode(true); c.querySelectorAll('select, input').forEach(function (x) { x.remove(); }); if (c.textContent.trim()) return c.textContent.trim(); }
    if (s.title) return s.title;
    var td = s.closest('td'), tb = td && td.closest('table'), th = tb && tb.tHead && tb.tHead.rows[0] && tb.tHead.rows[0].cells[td.cellIndex]; if (th && th.textContent.trim()) return th.textContent.trim();
    var p = s.previousElementSibling; if (p && p.tagName === 'LABEL') return p.textContent.trim();
    return s.options[0] ? s.options[0].textContent.trim() : '';
  }
  function option(o, i) {
    var d = make('div', 'dd__opt'), t = o.label || o.textContent.trim(), m = /^(.*\S)\s(\([^()]+\))$/.exec(t);
    d.id = 'ddOpt' + i; d.setAttribute('role', 'option'); d.setAttribute('aria-selected', String(o.selected));
    if (m) { d.appendChild(make('span', '', m[1] + ' ')); d.appendChild(make('span', 'dd__note', m[2])); } else d.textContent = t || '\u00a0';
    if (o.disabled || (o.parentNode.tagName === 'OPTGROUP' && o.parentNode.disabled)) d.setAttribute('aria-disabled', 'true');
    d._o = o; opts.push(d); return d;
  }
  function open(s) {
    if (!pop) build(); if (sel) close(false); hideTip();
    sel = s; opts = []; cur = -1; list.textContent = ''; var n = 0, g = 0;
    Array.prototype.forEach.call(s.children, function (c) {
      if (c.hidden) return;
      if (c.tagName === 'OPTGROUP') {
        var b = make('div', 'dd__group'), h = make('div', 'dd__head', c.label); h.id = 'ddGroup' + g++; b.setAttribute('role', 'group'); b.setAttribute('aria-labelledby', h.id); b.appendChild(h);
        Array.prototype.forEach.call(c.children, function (o) { if (!o.hidden) b.appendChild(option(o, n++)); }); list.appendChild(b);
      } else if (c.tagName === 'OPTION') list.appendChild(option(c, n++));
    });
    list.setAttribute('aria-label', nameOf(s)); pop.dir = getComputedStyle(s).direction; pop.lang = s.lang || document.documentElement.lang;
    s.setAttribute('aria-expanded', 'true'); pop.hidden = false; place(); list.focus({ preventScroll: true });
    mark(Math.max(0, opts.findIndex(function (d) { return d._o.selected; })), true);
  }
  function place() {
    var r = sel.getBoundingClientRect(), W = document.documentElement.clientWidth, H = window.innerHeight, gap = 6, edge = 8;
    if (!r.width || r.bottom < 0 || r.top > H) return close(false);
    pop.style.maxHeight = 'none'; pop.style.width = 'max-content'; pop.style.minWidth = Math.min(r.width, W - edge * 2) + 'px'; pop.style.maxWidth = Math.min(Math.max(r.width, 440), W - edge * 2) + 'px';
    var below = H - r.bottom - gap - edge, above = r.top - gap - edge, want = Math.min(pop.scrollHeight + 2, 400), up = below < Math.min(want, 240) && above > below;
    pop.style.maxHeight = Math.max(120, Math.min(want, up ? above : below)) + 'px';
    var w = pop.offsetWidth, x = pop.dir === 'rtl' ? r.right - w : r.left;
    pop.style.left = Math.max(edge, Math.min(x, W - w - edge)) + 'px';
    pop.style.top = (up ? Math.max(edge, r.top - gap - pop.offsetHeight) : r.bottom + gap) + 'px';
  }
  function mark(i, scroll) {
    if (i < 0 || i >= opts.length || i === cur) return; if (opts[cur]) opts[cur].classList.remove('is-active');
    cur = i; var d = opts[i]; d.classList.add('is-active'); list.setAttribute('aria-activedescendant', d.id); if (!scroll) return;
    var head = d.previousElementSibling && d.previousElementSibling.classList.contains('dd__head') ? d.previousElementSibling.offsetHeight + 4 : 0;
    var h = d.closest('.dd__group') ? 36 : 0, top = d.offsetTop, bot = top + d.offsetHeight;
    if (top - Math.max(head, h) < list.scrollTop) list.scrollTop = i === 0 ? 0 : top - Math.max(head, h); else if (bot > list.scrollTop + list.clientHeight) list.scrollTop = bot - list.clientHeight + 2;
  }
  function step(from, by) { for (var i = from; i >= 0 && i < opts.length; i += by) if (!opts[i].hasAttribute('aria-disabled')) return i; return cur; }
  function close(back) {
    if (!sel) return; var s = sel; sel = null; pop.hidden = true; s.removeAttribute('aria-expanded');
    if (back) { if (!s.isConnected && s.id) s = document.getElementById(s.id) || s; s.focus({ preventScroll: true }); }
  }
  function choose(i) {
    var d = opts[i], s = sel; if (!s || !d || d.hasAttribute('aria-disabled')) return; var o = d._o, changed = !o.selected; close(true); if (!changed || !s.isConnected) return;
    o.selected = true; s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true }));
    if (!s.isConnected && s.id) { var again = document.getElementById(s.id); if (again && (document.activeElement === document.body || !document.activeElement)) again.focus({ preventScroll: true }); }
  }
  function find(ch) {
    var now = Date.now(); typed = now - typedAt > 700 ? ch : typed + ch; typedAt = now; var q = typed.toLowerCase(), same = q.split('').every(function (c) { return c === q[0]; }), k = same ? q[0] : q, n = opts.length;
    for (var j = 0; j < n; j++) { var i = (cur + (same ? 1 : 0) + j) % n; if (!opts[i].hasAttribute('aria-disabled') && opts[i].textContent.trim().toLowerCase().indexOf(k) === 0) return mark(i, true); }
  }
  function onListKey(e) {
    var k = e.key, page = Math.max(1, Math.floor(list.clientHeight / 42) - 1);
    if (k === 'Tab') { choose(cur); return; }   // like a normal dropdown: keep the choice and move on
    if (e.ctrlKey || e.metaKey) return;
    if (k === 'ArrowDown' && !e.altKey) mark(step(cur + 1, 1), true); else if (k === 'ArrowUp' && !e.altKey) mark(step(cur - 1, -1), true);
    else if (k === 'Home') mark(step(0, 1), true); else if (k === 'End') mark(step(opts.length - 1, -1), true);
    else if (k === 'PageDown') mark(step(Math.min(opts.length - 1, cur + page), -1), true); else if (k === 'PageUp') mark(step(Math.max(0, cur - page), 1), true);
    else if (k === 'Enter' || (k === ' ' && Date.now() - typedAt > 700) || (e.altKey && k === 'ArrowUp')) choose(cur);
    else if (k === 'Escape' || k === 'F4') close(true); else if (k.length === 1) find(k); else return;
    e.preventDefault(); e.stopPropagation();
  }

  document.addEventListener('mousedown', function (e) {
    if (sel && !pop.contains(e.target)) { var was = sel; close(e.target === was); if (e.target === was) { e.preventDefault(); return; } }
    if (e.button === 0 && usable(e.target)) { e.preventDefault(); open(e.target); }
  }, true);
  document.addEventListener('keydown', function (e) {
    if (!usable(e.target) || e.ctrlKey || e.metaKey) return; var k = e.key;
    if (k === ' ' || k === 'ArrowDown' || k === 'ArrowUp' || k === 'F4' || (k === 'Enter' && !e.target.form)) { e.preventDefault(); open(e.target); }
    else if (k.length === 1 && !e.altKey) { e.preventDefault(); open(e.target); find(k); }
  }, true);
  document.addEventListener('focusin', function (e) { var t = e.target; if (usable(t) && !t.hasAttribute('aria-label') && !t.hasAttribute('aria-labelledby') && !(t.labels && t.labels.length)) t.setAttribute('aria-label', nameOf(t)); });
  // touch: open on a tap, not while scrolling
  document.addEventListener('touchstart', function (e) { var t = e.changedTouches[0]; touch = usable(e.target) ? { t: e.target, x: t.clientX, y: t.clientY } : null; }, { passive: true, capture: true });
  document.addEventListener('touchend', function (e) {
    var t = e.changedTouches[0], s = touch; touch = null; if (!s || e.target !== s.t || Math.abs(t.clientX - s.x) > 10 || Math.abs(t.clientY - s.y) > 10) return;
    e.preventDefault(); if (sel === s.t) close(true); else open(s.t);
  }, { passive: false, capture: true });
  addEventListener('scroll', function (e) { hideTip(); if (sel && e.target !== list) { if (sel.isConnected) place(); else close(false); } }, true);
  addEventListener('resize', function () { if (sel) place(); });
  addEventListener('hashchange', function () { close(false); });

  /* ---------- tooltips: the title attribute, in the theme ---------- */
  var tip = null, tipFor = null, wait = 0;
  function hideTip() { clearTimeout(wait); if (tipFor) { if (tipFor._title && !tipFor.hasAttribute('title')) tipFor.setAttribute('title', tipFor._title); tipFor = null; } if (tip) tip.hidden = true; }
  function showTip(el, delay) {
    hideTip(); var text = el.getAttribute('title'); if (!text) return; tipFor = el; el._title = text;
    wait = setTimeout(function () {
      if (tipFor !== el || !el.isConnected) return; if (!tip) { tip = make('div', 'tip'); tip.setAttribute('aria-hidden', 'true'); document.body.appendChild(tip); }
      tip.textContent = text; tip.dir = getComputedStyle(el).direction; tip.hidden = false; tip.style.left = tip.style.top = '0'; var r = el.getBoundingClientRect(), W = document.documentElement.clientWidth, w = tip.offsetWidth, h = tip.offsetHeight;
      tip.style.left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, W - w - 8)) + 'px'; tip.style.top = (r.bottom + 8 + h > innerHeight ? Math.max(8, r.top - h - 8) : r.bottom + 8) + 'px';
    }, delay);
  }
  document.addEventListener('mouseover', function (e) {
    if (tipFor && tipFor.contains(e.target)) return; var el = e.target.closest && e.target.closest('[title]:not(iframe)'); hideTip(); if (!el) return;
    showTip(el, 350); if (tipFor) el.removeAttribute('title');   // put back on leaving, so the browser's own tooltip does not show as well
  });
  document.addEventListener('mouseout', function (e) { if (tipFor && !tipFor.contains(e.relatedTarget)) hideTip(); });
  document.addEventListener('focusin', function (e) { var t = e.target; if (t.matches && t.matches('[title]:not(iframe):focus-visible')) showTip(t, 350); });
  document.addEventListener('focusout', hideTip);
  document.addEventListener('mousedown', hideTip);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideTip(); });
})();
