/* ================= 计算机网络刷题器 · 应用逻辑 ================= */
(function () {
  'use strict';

  const STORE_KEY = 'netquiz_kurose_v1';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const now = () => Date.now();
  function fmtDate(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  const today = () => fmtDate(new Date());

  /* ---------------- 数据 ---------------- */
  let QUESTIONS = [];
  function collectBank() {
    const bank = window.QUESTION_BANK || [];
    const out = [];
    (function walk(a) {
      for (const x of a) {
        if (Array.isArray(x)) walk(x);
        else if (x && x.id && x.q) out.push(x);
      }
    })(bank);
    const seen = new Set();
    const uniq = [];
    for (const q of out) {
      if (seen.has(q.id)) continue;
      seen.add(q.id);
      if (!Array.isArray(q.opts)) q.opts = [];
      if (!Array.isArray(q.ans)) q.ans = [];
      if (!Array.isArray(q.optsZh) || q.optsZh.length !== q.opts.length) q.optsZh = q.opts.map(() => '');
      q.ch = Number(q.ch) || 1;
      uniq.push(q);
    }
    uniq.sort((a, b) => a.ch - b.ch || String(a.id).localeCompare(String(b.id)));
    return uniq;
  }

  /* ---------------- 状态 ---------------- */
  const DEFAULT_STATE = {
    records: {}, fav: {}, wrong: {}, daily: {},
    ui: { zh: true, shuffle: false, ch: 0, scope: 'all', simMode: 'list', simGroup: '' },
    ai: { base: '', key: '', model: '', temp: '0.3', stream: true, ctx: true },
    chat: [],
    pos: { main: 0, wrong: 0, sim: 0 }
  };
  let state = JSON.parse(JSON.stringify(DEFAULT_STATE));

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      const s = JSON.parse(raw);
      state = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), s || {});
      state.ui = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE.ui)), s.ui || {});
      state.ai = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE.ai)), s.ai || {});
      state.pos = Object.assign({ main: 0, wrong: 0, sim: 0 }, s.pos || {});
      ['records', 'fav', 'wrong', 'daily'].forEach(k => { if (!state[k] || typeof state[k] !== 'object') state[k] = {}; });
      if (!Array.isArray(state.chat)) state.chat = [];
    } catch (e) { console.warn('load failed', e); }
  }
  let saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
      catch (e) { console.warn('save failed', e); }
    }, 120);
  }

  /* ---------------- 题目集 ---------------- */
  function isWrong(qid) { const r = state.records[qid]; return !!(state.wrong[qid] || (r && r.w > 0)); }
  function isDone(qid) { const r = state.records[qid]; return !!(r && r.a > 0); }
  function isFav(qid) { return !!state.fav[qid]; }

  function currentList() {
    const ch = state.ui.ch, scope = state.ui.scope;
    let list = QUESTIONS.filter(q => (ch === 0 || q.ch === ch));
    if (scope === 'undone') list = list.filter(q => !isDone(q.id));
    else if (scope === 'wrong') list = list.filter(q => isWrong(q.id));
    else if (scope === 'fav') list = list.filter(q => isFav(q.id));
    if (state.ui.shuffle) {
      const seed = state.ui.seed || (state.ui.seed = Math.floor(Math.random() * 1e9));
      const rank = (q) => {
        let h = seed ^ 0x9e3779b9;
        const s = String(q.id);
        for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 2654435761); h ^= h >>> 13; }
        return (h >>> 0);
      };
      list = list.slice().sort((a, b) => rank(a) - rank(b));
    }
    return list;
  }

  /* ---------------- 工具 ---------------- */
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
  const TYPE_LABEL = { single: 'Single choice', multi: 'Multiple choice', tf: 'True / False' };
  function typeCls(t) { return t === 'multi' ? 't-multi' : (t === 'tf' ? 't-tf' : ''); }
  function stars(d) { const n = Math.max(1, Math.min(3, Number(d) || 1)); return '★'.repeat(n) + '☆'.repeat(3 - n); }
  function sameSet(a, b) { if (a.length !== b.length) return false; const s = new Set(a); return b.every(x => s.has(x)); }
  function download(name, text) {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  }

  /* ---------------- 术语高亮（有 glossary 才生效） ---------------- */
  let TERM_MAP = [];
  function glossList() {
    const g = window.GLOSSARY || [];
    const out = [];
    (function walk(a) {
      for (const x of a) {
        if (Array.isArray(x)) walk(x);
        else if (x && x.term) out.push(x);
      }
    })(g);
    return out;
  }
  function buildTermMap() {
    const g = glossList();
    if (!g.length) return;
    const seen = new Set();
    TERM_MAP = g
      .filter(x => x && x.term && String(x.term).length >= 3)
      .filter(x => { const k = String(x.term).toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; })
      .sort((a, b) => String(b.term).length - String(a.term).length)
      .map(x => ({
        term: String(x.term),
        key: String(x.m || x.term),
        zh: x.zh || '', def: x.def || '', defZh: x.defZh || ''
      }));
  }
  function highlightTerms(html) {
    if (!TERM_MAP.length || !html) return html;
    let out = html;
    for (const t of TERM_MAP.slice(0, 220)) {
      const key = t.key || t.term;
      if (!key || key.length < 3) continue;
      const re = new RegExp('(^|[^A-Za-z0-9_\\-])(' + key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![A-Za-z0-9_\\-])', 'g');
      out = out.replace(re, (m, pre, word) => pre + '<span class="term" data-t="' + esc(key) + '">' + word + '</span>');
    }
    return out;
  }
  function termTip(term) {
    const k = String(term).toLowerCase();
    const t = TERM_MAP.find(x => String(x.key).toLowerCase() === k) || TERM_MAP.find(x => x.term.toLowerCase() === k);
    if (!t) return '';
    return '<b>' + esc(t.term) + '</b>' + (t.zh ? ' ' + esc(t.zh) : '') + (t.defZh ? '<br>' + esc(t.defZh) : (t.def ? '<br>' + esc(t.def) : ''));
  }

  /* ---------------- 刷题区 ---------------- */
  let pick = [];        // 当前多选选中
  const qHost = () => $('#qHost');
  function scopeHost(scopeKey) {
    if (scopeKey === 'wrong') return $('#wrongHost');
    if (scopeKey === 'sim') return $('#simHost');
    return qHost();
  }

  function renderPractice() {
    const list = currentList();
    const doneCount = list.filter(q => isDone(q.id)).length;
    $('#progressBar').style.width = list.length ? (doneCount / list.length * 100).toFixed(1) + '%' : '0%';
    if (!list.length) {
      qHost().innerHTML = '<div class="empty">当前筛选下没有题目。换个章节或范围试试（例如把「范围」切回“全部”）。</div>';
      return;
    }
    let i = Math.min(Math.max(0, state.pos.main | 0), list.length - 1);
    state.pos.main = i;
    const q = list[i];
    qHost().innerHTML = cardHTML(q, i, list.length, 'main');
    bindCard(list, i, 'main');
  }

  function cardHTML(q, i, total, scopeKey) {
    const rec = state.records[q.id];
    const answered = !!(rec && rec.a > 0 && Array.isArray(rec.lastAns));
    const myAns = answered ? rec.lastAns : [];
    const correct = answered && sameSet(myAns, q.ans);
    const opts = q.opts.map((o, k) => {
      let cls = 'opt';
      if (answered) {
        cls += ' locked';
        if (q.ans.includes(k)) cls += ' correct';
        else if (myAns.includes(k)) cls += ' wrong';
      }
      return '<div class="' + cls + '" data-k="' + k + '">' +
        '<div class="key">' + LETTERS[k] + '</div>' +
        '<div class="body"><div>' + esc(o) + '</div>' +
        (q.optsZh && q.optsZh[k] ? '<div class="ozh">' + esc(q.optsZh[k]) + '</div>' : '') +
        '</div></div>';
    }).join('');

    const resultHTML = answered
      ? '<span class="result ' + (correct ? 'ok' : (myAns.length && myAns.some(k => q.ans.includes(k)) ? 'part' : 'bad')) + '">' +
        (correct ? 'Correct' : (myAns.some(k => q.ans.includes(k)) ? 'Partially correct' : 'Wrong')) +
        ' · 正确答案 ' + q.ans.map(k => LETTERS[k]).join('') + '</span>'
      : '';

    return '<div class="qcard" data-qid="' + esc(q.id) + '">' +
      '<div class="qmeta">' +
      '<span class="badge">Ch' + q.ch + '</span>' +
      '<span class="badge sec">' + esc(q.sec || '') + '</span>' +
      '<span class="badge ' + typeCls(q.type) + '">' + (TYPE_LABEL[q.type] || q.type) + '</span>' +
      '<span class="badge diff" title="难度">' + stars(q.diff) + '</span>' +
      (isWrong(q.id) ? '<span class="badge t-multi">错题</span>' : '') +
      (q.simOf ? '<span class="badge t-multi">同类变体</span>' : '') +
      (isFav(q.id) ? '<span class="badge">★ 收藏</span>' : '') +
      '<span class="qindex">' + (i + 1) + ' / ' + total + '</span>' +
      '</div>' +
      '<div class="qtext">' + highlightTerms(esc(q.q)) + '</div>' +
      (q.qZh ? '<div class="qzh on">' + esc(q.qZh) + '</div>' : '') +
      '<div class="opts">' + opts + '</div>' +
      '<div class="actions">' +
      (q.type === 'multi' && !answered ? '<button class="primary" data-act="submit">提交答案</button>' : '') +
      (answered ? '<button data-act="redo">重做本题</button>' : '') +
      '<button data-act="prev">← 上一题</button>' +
      '<button class="primary" data-act="next">下一题 →</button>' +
      '<button data-act="fav">' + (isFav(q.id) ? '★ 已收藏' : '☆ 收藏') + '</button>' +
      '<button data-act="ask">问 AI</button>' +
      '<button data-act="exp">解析</button>' +
      (scopeKey === 'wrong' ? '<button data-act="unwrong">移出错题本</button>' : '') +
      resultHTML +
      '</div>' +
      '<div class="exp' + (answered ? ' on show-zh' : '') + '">' +
      '<h4>EXPLANATION</h4>' +
      '<div class="en">' + esc(q.exp || '') + '</div>' +
      (q.expZh ? '<div class="zh">' + esc(q.expZh) + '</div>' : '') +
      (q.tip ? '<div class="tip">考点：' + esc(q.tip) + '</div>' : '') +
      '</div>' +
      '</div>';
  }

  function bindCard(list, i, scopeKey) {
    const q = list[i];
    const card = $('.qcard', scopeHost(scopeKey));
    if (!card) return;
    pick = [];
    if (q.type === 'multi') {
      const rec = state.records[q.id];
      if (rec && rec.a > 0 && Array.isArray(rec.lastAns)) pick = rec.lastAns.slice();
    }
    // 点击选项
    $$('.opt', card).forEach(el => {
      el.addEventListener('click', () => {
        const k = Number(el.dataset.k);
        if (el.classList.contains('locked')) return;
        if (q.type === 'multi') {
          const idx = pick.indexOf(k);
          if (idx >= 0) pick.splice(idx, 1); else pick.push(k);
          el.classList.toggle('sel', pick.includes(k));
        } else {
          pick = [k];
          grade(list, i, scopeKey, pick);
        }
      });
    });
    // 按钮
    $$('[data-act]', card).forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.act;
        if (act === 'submit') {
          if (!pick.length) { btn.textContent = '请先选择选项'; setTimeout(() => btn.textContent = '提交答案', 1200); return; }
          grade(list, i, scopeKey, pick);
        } else if (act === 'next') go(list, i + 1, scopeKey);
        else if (act === 'prev') go(list, i - 1, scopeKey);
        else if (act === 'fav') {
          if (state.fav[q.id]) delete state.fav[q.id]; else state.fav[q.id] = now();
          save(); rerender(scopeKey);
        } else if (act === 'ask') {
          askAbout(q);
        } else if (act === 'exp') {
          const box = $('.exp', card);
          box.classList.toggle('on');
          box.classList.toggle('show-zh', $('#zhToggle').checked);
        } else if (act === 'redo') {
          const rec = state.records[q.id];
          if (rec) { rec.a = Math.max(0, rec.a - 1); rec.lastAns = null; rec.last = null; }
          save(); rerender(scopeKey);
        } else if (act === 'unwrong') {
          delete state.wrong[q.id];
          const rec = state.records[q.id];
          if (rec) rec.w = 0;
          save(); renderWrong(); renderPractice();
        }
      });
    });
  }

  function go(list, target, scopeKey) {
    if (target < 0) target = 0;
    if (target > list.length - 1) target = list.length - 1;
    state.pos[scopeKey === 'wrong' ? 'wrong' : (scopeKey === 'sim' ? 'sim' : 'main')] = target;
    save();
    rerender(scopeKey);
  }

  function grade(list, i, scopeKey, sel) {
    const q = list[i];
    const ok = sameSet(sel, q.ans);
    const rec = state.records[q.id] || { a: 0, c: 0, w: 0 };
    rec.a = (rec.a || 0) + 1;
    if (ok) {
      rec.c = (rec.c || 0) + 1;
      if (state.wrong[q.id]) { state.wrong[q.id].ok = (state.wrong[q.id].ok || 0) + 1; }
    } else {
      rec.w = (rec.w || 0) + 1;
      const w = state.wrong[q.id] || { n: 0 };
      w.n = (w.n || 0) + 1; w.last = now();
      state.wrong[q.id] = w;
    }
    rec.last = ok ? 1 : 0;
    rec.lastAns = sel.slice();
    rec.t = now();
    state.records[q.id] = rec;
    state.daily[today()] = (state.daily[today()] || 0) + 1;
    save();
    rerender(scopeKey);
    const card = $('.qcard', scopeHost(scopeKey));
    if (card) $('.exp', card).classList.add('on', 'show-zh');
  }

  /* ---------------- 错题本 ---------------- */
  function renderWrong() {
    const items = QUESTIONS.filter(q => state.wrong[q.id] || (state.records[q.id] && state.records[q.id].w > 0));
    $('#wrongCount').textContent = items.length + ' 题';
    const host = $('#wrongHost');
    if (!items.length) { host.innerHTML = '<div class="empty">错题本是空的。做错的题会自动收进来。</div>'; return; }
    let i = Math.min(Math.max(0, state.pos.wrong | 0), items.length - 1);
    state.pos.wrong = i;
    host.innerHTML = cardHTML(items[i], i, items.length, 'wrong');
    bindCard(items, i, 'wrong');
  }

  /* ---------------- 同类错题（相似变体） ---------------- */
  let SIM = [];

  function collectSim() {
    const out = [];
    (function walk(a) {
      (a || []).forEach(x => {
        if (Array.isArray(x)) walk(x);
        else if (x && x.id && x.q) out.push(x);
      });
    })(window.SIM_BANK || []);
    const seen = {};
    const uniq = [];
    out.forEach(q => {
      if (seen[q.id]) return;
      seen[q.id] = 1;
      if (!Array.isArray(q.opts)) q.opts = [];
      if (!Array.isArray(q.ans)) q.ans = [];
      if (!Array.isArray(q.optsZh) || q.optsZh.length !== q.opts.length) q.optsZh = q.opts.map(() => '');
      q.ch = Number(q.ch) || 1;
      if (!q.simOf) q.simOf = 'misc';
      if (!q.simTitle) q.simTitle = '未分组变体';
      uniq.push(q);
    });
    return uniq;
  }

  function simGroups() {
    const order = [];
    const map = {};
    SIM.forEach(q => {
      if (!map[q.simOf]) { map[q.simOf] = []; order.push(q.simOf); }
      map[q.simOf].push(q);
    });
    return order.map(k => {
      const items = map[k];
      return {
        key: k, items: items,
        title: items[0].simTitle || '未分组变体',
        srcQ: items[0].srcQ || '', srcZh: items[0].srcZh || '', srcAns: items[0].srcAns || ''
      };
    });
  }

  function simGroupByKey(key) { return simGroups().filter(g => g.key === key)[0] || null; }

  function simList() {
    if (state.ui.simMode === 'all') return SIM;
    const g = simGroupByKey(state.ui.simGroup);
    return g ? g.items : [];
  }

  function rerender(scopeKey) {
    if (scopeKey === 'wrong') renderWrong();
    else if (scopeKey === 'sim') renderSim();
    else renderPractice();
  }

  function simStat(q) {
    const rec = state.records[q.id];
    if (!rec || !(rec.a > 0) || !Array.isArray(rec.lastAns)) return '<span class="simstat">未做</span>';
    return sameSet(rec.lastAns, q.ans) ? '<span class="simstat ok">做对</span>' : '<span class="simstat bad">做错</span>';
  }

  function renderSim() {
    const host = $('#simHost');
    if (!host) return;
    const groups = simGroups();
    if ($('#simCount')) $('#simCount').textContent = SIM.length + ' 题';
    if ($('#simGroupCount')) $('#simGroupCount').textContent = groups.length + ' 组';
    if (!SIM.length) {
      host.innerHTML = '<div class="empty">还没有同类变体题。把错题截图发我，我按考点补进这里。</div>';
      return;
    }
    const list = simList();
    const inPractice = (state.ui.simMode === 'all' && list.length) || (state.ui.simMode === 'group' && list.length);
    if (inPractice) {
      const g = simGroupByKey(state.ui.simGroup);
      const title = state.ui.simMode === 'all' ? '全部同类变体' : (g ? g.title : '同类变体');
      let i = Math.min(Math.max(0, state.pos.sim | 0), list.length - 1);
      state.pos.sim = i;
      host.innerHTML = '<div class="simgroupbar">' +
        '<span class="badge">' + esc(title) + '</span>' +
        '<span class="badge sec">' + (i + 1) + ' / ' + list.length + '</span>' +
        (g && g.srcAns ? '<span class="badge sec">' + esc(g.srcAns) + '</span>' : '') +
        '<div class="spacer"></div>' +
        '<button class="small" data-sim="back">← 返回分组列表</button>' +
        '</div>' + cardHTML(list[i], i, list.length, 'sim');
      bindCard(list, i, 'sim');
      $$('[data-sim="back"]', host).forEach(b => b.addEventListener('click', () => {
        state.ui.simMode = 'list'; save(); renderSim();
      }));
      return;
    }
    host.innerHTML = groups.map(g => {
      const rows = g.items.map((q, k) =>
        '<div class="simrow" data-g="' + esc(g.key) + '" data-i="' + k + '">' +
        '<span class="badge sec">' + esc(q.id) + '</span>' +
        '<span class="badge ' + typeCls(q.type) + '">' + (TYPE_LABEL[q.type] || q.type) + '</span>' +
        '<span class="badge diff">' + stars(q.diff) + '</span>' +
        '<span class="svar">' + esc(q.variant || '') + '</span>' +
        simStat(q) +
        '</div>').join('');
      return '<div class="simpanel">' +
        '<h3>' + esc(g.title) + '<span class="badge">' + g.items.length + ' 道变体</span></h3>' +
        '<div class="simsrc">' +
        '<div class="srclabel">原型错题 · ORIGINAL</div>' +
        '<div class="sq">' + esc(g.srcQ) + '</div>' +
        (g.srcZh ? '<div class="szh">' + esc(g.srcZh) + '</div>' : '') +
        (g.srcAns ? '<div class="sans">' + esc(g.srcAns) + '</div>' : '') +
        '</div>' +
        '<div class="simlist">' + rows + '</div>' +
        '<div class="actions"><button class="primary" data-sim="start" data-g="' + esc(g.key) + '">练这一组 ›</button></div>' +
        '</div>';
    }).join('');
    $$('[data-sim="start"]', host).forEach(b => b.addEventListener('click', () => {
      state.ui.simMode = 'group'; state.ui.simGroup = b.dataset.g; state.pos.sim = 0; save(); renderSim();
    }));
    $$('.simrow', host).forEach(r => r.addEventListener('click', () => {
      state.ui.simMode = 'group'; state.ui.simGroup = r.dataset.g; state.pos.sim = Number(r.dataset.i) || 0; save(); renderSim();
    }));
  }

  function simText() {
    const groups = simGroups();
    const L = ['同类错题 · 相似变体清单'];
    groups.forEach((g, gi) => {
      L.push('');
      L.push('=== 组 ' + (gi + 1) + '：' + g.title + ' ===');
      L.push('[原型] ' + g.srcQ);
      if (g.srcZh) L.push('       ' + g.srcZh);
      if (g.srcAns) L.push('       ' + g.srcAns);
      g.items.forEach((q, k) => {
        L.push('');
        L.push('(' + (k + 1) + ') ' + q.id + ' | ' + q.type + ' | diff' + q.diff + ' | ' + (q.variant || ''));
        L.push(q.q);
        if (q.qZh) L.push(q.qZh);
        q.opts.forEach((o, j) => L.push('    ' + LETTERS[j] + '. ' + o));
        L.push('答案: ' + q.ans.map(j => LETTERS[j]).join(''));
        L.push('解析: ' + (q.exp || ''));
        if (q.expZh) L.push('      ' + q.expZh);
        if (q.tip) L.push('考点: ' + q.tip);
      });
    });
    return L.join('\r\n');
  }

  function exportSim() { download('sim_questions_' + today() + '.txt', simText()); }

  /* ---------------- 统计 ---------------- */
  function renderStats() {
    const total = QUESTIONS.length;
    const done = QUESTIONS.filter(q => isDone(q.id)).length;
    const attempted = QUESTIONS.reduce((s, q) => s + ((state.records[q.id] && state.records[q.id].a) || 0), 0);
    const correct = QUESTIONS.reduce((s, q) => s + ((state.records[q.id] && state.records[q.id].c) || 0), 0);
    const wrongN = QUESTIONS.filter(q => isWrong(q.id)).length;
    const rate = attempted ? (correct / attempted * 100).toFixed(1) : '—';
    $('#statTop').innerHTML = [
      ['题库总量', total], ['已做题目', done], ['累计作答', attempted],
      ['总正确率', rate === '—' ? '—' : rate + '%'], ['错题数', wrongN], ['收藏', Object.keys(state.fav).length]
    ].map(([k, v]) => '<div class="stat"><b>' + v + '</b><span>' + k + '</span></div>').join('');

    const chapters = {};
    QUESTIONS.forEach(q => { (chapters[q.ch] = chapters[q.ch] || []).push(q); });
    let rows = '';
    Object.keys(chapters).sort((a, b) => a - b).forEach(ch => {
      const qs = chapters[ch];
      const d = qs.filter(q => isDone(q.id)).length;
      const c = qs.reduce((s, q) => s + ((state.records[q.id] && state.records[q.id].c) || 0), 0);
      const a = qs.reduce((s, q) => s + ((state.records[q.id] && state.records[q.id].a) || 0), 0);
      const r = a ? Math.round(c / a * 100) : 0;
      const w = qs.filter(q => isWrong(q.id)).length;
      rows += '<tr><td><b>Ch' + ch + '</b></td><td>' + d + ' / ' + qs.length + '</td><td>' + w + '</td>' +
        '<td>' + (a ? r + '%' : '—') + '</td><td style="width:160px"><div class="bar"><div style="width:' + r + '%;background:' + (r >= 80 ? 'var(--ok)' : r >= 50 ? 'var(--warn)' : 'var(--bad)') + '"></div></div></td></tr>';
    });
    $('#statCh').innerHTML = '<table class="tbl"><thead><tr><th>章</th><th>已做</th><th>错题</th><th>正确率</th><th>进度条</th></tr></thead><tbody>' + rows + '</tbody></table>';

    const byType = {}, byDiff = {};
    QUESTIONS.forEach(q => {
      const r = state.records[q.id] || {};
      (byType[q.type] = byType[q.type] || { a: 0, c: 0 });
      byType[q.type].a += r.a || 0; byType[q.type].c += r.c || 0;
      const d = '难度 ' + (q.diff || 1);
      (byDiff[d] = byDiff[d] || { a: 0, c: 0 });
      byDiff[d].a += r.a || 0; byDiff[d].c += r.c || 0;
    });
    const mk = (obj, label) => Object.keys(obj).sort().map(k => {
      const o = obj[k], r = o.a ? Math.round(o.c / o.a * 100) : 0;
      return '<tr><td>' + (label === 'type' ? (TYPE_LABEL[k] || k) : k) + '</td><td>' + o.a + '</td><td>' + (o.a ? r + '%' : '—') + '</td></tr>';
    }).join('');
    $('#statType').innerHTML = '<table class="tbl"><thead><tr><th>类型</th><th>作答次数</th><th>正确率</th></tr></thead><tbody>' +
      mk(byType, 'type') + mk(byDiff, 'diff') + '</tbody></table>';

    let bars = '';
    for (let d = 13; d >= 0; d--) {
      const dt = new Date(); dt.setDate(dt.getDate() - d);
      const day = fmtDate(dt);
      const n = state.daily[day] || 0;
      bars += '<div style="display:flex;align-items:center;gap:10px;margin-bottom:5px"><span style="width:82px;color:var(--sub);font-size:12.5px;font-family:var(--mono)">' + day.slice(5) + '</span>' +
        '<div class="bar" style="flex:1"><div style="width:' + Math.min(100, n * 5) + '%"></div></div><span style="width:36px;text-align:right;font-size:12.5px;color:var(--sub)">' + n + '</span></div>';
    }
    $('#statDaily').innerHTML = bars;
  }

  /* ---------------- 术语 ---------------- */
  function renderGlossary() {
    const host = $('#glossHost');
    const g = glossList();
    if (!g.length) {
      host.innerHTML = '<div class="empty">未加载术语表（glossary.js 不存在或被拦截）。术语原文可查阅 net_syllabus.md。</div>';
      return;
    }
    const ch = state.ui.gch || 0;
    const kw = ($('#glossSearch').value || '').trim().toLowerCase();
    let items = g.filter(x => (ch === 0 || Number(x.ch) === ch));
    if (kw) items = items.filter(x => (String(x.term) + ' ' + (x.zh || '') + ' ' + (x.defZh || '') + ' ' + (x.def || '')).toLowerCase().includes(kw));
    host.innerHTML = items.map(x => '<div class="row"><b>' + esc(x.term) + '</b>' +
      (x.zh ? ' <span>· ' + esc(x.zh) + '</span>' : '') +
      (x.def ? '<div style="font-size:13px;color:var(--sub);margin-top:3px">' + esc(x.def) + '</div>' : '') +
      (x.defZh ? '<div style="font-size:13px;margin-top:2px">' + esc(x.defZh) + '</div>' : '') +
      '</div>').join('') || '<div class="empty">没有匹配的术语</div>';
  }

  /* ---------------- AI 问答 ---------------- */
  function aiConfigured() { return !!(state.ai.base && state.ai.key && state.ai.model); }

  function currentQuestion() {
    const list = currentList();
    const q = list[state.pos.main | 0];
    return q || null;
  }

  function qContext(q) {
    if (!q) return '';
    const opts = q.opts.map((o, k) => LETTERS[k] + '. ' + o).join('\n');
    return [
      '[Current question]',
      'Chapter ' + q.ch + ' · ' + (q.sec || '') + ' · ' + (q.type || ''),
      q.q,
      opts,
      'Correct answer: ' + q.ans.map(k => LETTERS[k]).join(''),
      'Explanation: ' + (q.exp || ''),
      '考点: ' + (q.tip || '')
    ].join('\n');
  }

  const SYS_PROMPT = 'You are a patient networking tutor for Kurose & Ross "Computer Networking: A Top-Down Approach" (7th ed). '
    + 'Answer in Chinese by default, but keep all technical terms in English (e.g. go-back-N, selective repeat, CSMA/CA, TCP congestion control). '
    + 'When explaining a question: state the correct answer, why it is correct (with formulas and numbers when relevant), and why each distractor is wrong. '
    + 'Be concise and structured.';

  function renderChat() {
    const box = $('#chatBox');
    if (!state.chat.length) {
      box.innerHTML = '<div class="msg ai">你好，我是这门课的 AI 助教。可以让我解释任意一道题，也可以直接问协议细节，例如 “Compare go-back-N and selective repeat in terms of efficiency and complexity”。</div>';
    } else {
      box.innerHTML = state.chat.map(m =>
        '<div class="msg ' + (m.role === 'user' ? 'user' : 'ai') + '">' + esc(m.content || '') + '</div>'
      ).join('');
    }
    box.scrollTop = box.scrollHeight;
    $('#aiStatus').textContent = aiConfigured()
      ? '状态：已配置 ' + state.ai.model + '（@ ' + state.ai.base + '）'
      : '状态：未配置 API Key，可点「复制提问模板」粘贴到任意 AI 使用';
  }

  function pushChat(role, content) {
    state.chat.push({ role, content, t: now() });
    if (state.chat.length > 200) state.chat = state.chat.slice(-200);
    save(); renderChat();
  }

  async function callAI(userText, onDelta) {
    const base = String(state.ai.base || '').trim().replace(/\/+$/, '');
    if (!/^https?:\/\//i.test(base)) {
      throw new Error('Base URL 未填写或格式不对（必须以 http:// 或 https:// 开头）。请在「设置」页填好后先点「保存」。');
    }
    if (!String(state.ai.key || '').trim()) {
      throw new Error('API Key 未填写。请在「设置」页填好后先点「保存」。');
    }
    const url = /\/chat\/completions$/.test(base) ? base : base + '/chat/completions';
    const messages = [{ role: 'system', content: SYS_PROMPT }];
    const q = $('#ctxToggle').checked ? currentQuestion() : null;
    if (q) messages.push({ role: 'system', content: qContext(q) });
    // 只用合法角色回灌历史：界面上的 'ai' 必须映射成 'assistant'，并剔除空消息、占位消息与本地错误提示
    const hist = state.chat
      .filter(m => m && typeof m.content === 'string' && m.content.trim())
      .filter(m => !m.pending)
      .filter(m => !/^(请求失败：|尚未配置 AI 接口)/.test(m.content))
      .slice(-12)
      .map(m => ({ role: m.role === 'ai' ? 'assistant' : m.role, content: m.content }))
      .filter(m => m.role === 'user' || m.role === 'assistant');
    // 若历史末尾正是本次提问，先移除，避免同一条用户消息发两遍
    if (hist.length && hist[hist.length - 1].role === 'user' && hist[hist.length - 1].content === userText) hist.pop();
    hist.forEach(m => messages.push(m));
    messages.push({ role: 'user', content: userText });

    const body = {
      model: state.ai.model,
      messages,
      temperature: Number(state.ai.temp) || 0.3,
      stream: !!state.ai.stream && typeof onDelta === 'function'
    };
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + state.ai.key },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      let t = '';
      try { t = await res.text(); } catch (e) { }
      throw new Error('HTTP ' + res.status + ' ' + t.slice(0, 300));
    }
    if (!body.stream) {
      const j = await res.json();
      return (j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content) || '(空响应)';
    }
    const reader = res.body.getReader();
    const dec = new TextDecoder('utf-8');
    let buf = '', full = '';
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      const lines = buf.split('\n');
      buf = lines.pop();
      for (const line of lines) {
        const s = line.trim();
        if (!s.startsWith('data:')) continue;
        const payload = s.slice(5).trim();
        if (payload === '[DONE]') continue;
        try {
          const j = JSON.parse(payload);
          const d = j.choices && j.choices[0] && (j.choices[0].delta || {});
          const piece = (d && d.content) || '';
          if (piece) { full += piece; onDelta(full); }
        } catch (e) { /* 忽略心跳 */ }
      }
    }
    return full || '(空响应)';
  }

  async function sendChat(text) {
    text = (text || '').trim();
    if (!text) return;
    pushChat('user', text);
    const input = $('#chatInput');
    input.value = '';
    if (!aiConfigured()) {
      const q = $('#ctxToggle').checked ? currentQuestion() : null;
      pushChat('ai', '尚未配置 AI 接口。可在「设置 → AI 接口」填入 Base URL / API Key / Model 后重试；\n或复制下面的模板，粘贴到任意 AI 中提问：\n\n' + (q ? qContext(q) + '\n\n' : '') + text);
      return;
    }
    // 占位消息，用于流式刷新
    state.chat.push({ role: 'ai', content: '', t: now(), pending: true });
    renderChat();
    const idx = state.chat.length - 1;
    try {
      await callAI(text, (partial) => {
        state.chat[idx].content = partial;
        renderChat();
      });
      state.chat[idx].pending = false;
      if (!state.chat[idx].content) state.chat[idx].content = '(空响应)';
    } catch (e) {
      state.chat[idx].content = '请求失败：' + (e && e.message ? e.message : e)
        + '\n\n排查：401/403 查 API Key；400 model 查 Model 名（DeepSeek 用 deepseek-chat 或 deepseek-reasoner）；'
        + '404 查 Base URL（DeepSeek 填 https://api.deepseek.com）；Failed to fetch 多为网络或跨域被拦截。';
    }
    save(); renderChat();
  }

  function askAbout(q) {
    switchView('ai');
    const box = $('#chatInput');
    box.value = '请解释第 ' + q.ch + ' 章这道题（' + q.id + '）：为什么答案是 ' + q.ans.map(k => LETTERS[k]).join('') + '？其他选项分别错在哪？';
    box.focus();
    renderChat();
  }

  /* ---------------- 视图切换 ---------------- */
  function switchView(name) {
    $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.view === name));
    ['practice', 'wrong', 'sim', 'stats', 'glossary', 'ai', 'settings'].forEach(v => {
      $('#view-' + v).style.display = (v === name) ? '' : 'none';
    });
    if (name === 'practice') renderPractice();
    if (name === 'wrong') renderWrong();
    if (name === 'sim') renderSim();
    if (name === 'stats') renderStats();
    if (name === 'glossary') renderGlossary();
    if (name === 'ai') renderChat();
    if (name === 'settings') fillSettings();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------------- 设置 ---------------- */
  function fillSettings() {
    $('#setBase').value = state.ai.base || '';
    $('#setKey').value = state.ai.key || '';
    $('#setModel').value = state.ai.model || '';
    $('#setTemp').value = state.ai.temp || '0.3';
    const total = QUESTIONS.length;
    const chs = Array.from(new Set(QUESTIONS.map(q => q.ch))).sort((a, b) => a - b);
    const per = chs.map(c => 'Ch' + c + ':' + QUESTIONS.filter(q => q.ch === c).length).join(' · ');
    $('#dataInfo').innerHTML = '题库共 <b>' + total + '</b> 题（' + per + '）。<br>术语表条目：<b>' + glossList().length + '</b> 条。<br>题库来源：Kurose &amp; Ross《Computer Networking: A Top-Down Approach》7e 课件 全 9 章。';
  }

  /* ---------------- 初始化 ---------------- */
  function buildChapterChips() {
    const chs = Array.from(new Set(QUESTIONS.map(q => q.ch))).sort((a, b) => a - b);
    let html = '<span class="chip' + (state.ui.ch === 0 ? ' active' : '') + '" data-ch="0">全部</span>';
    html += chs.map(c => '<span class="chip' + (state.ui.ch === c ? ' active' : '') + '" data-ch="' + c + '">Ch' + c + '</span>').join('');
    $('#chChips').innerHTML = html;
    $$('#chChips .chip').forEach(el => el.addEventListener('click', () => {
      state.ui.ch = Number(el.dataset.ch);
      state.pos.main = 0; save();
      $$('#chChips .chip').forEach(x => x.classList.toggle('active', x === el));
      renderPractice();
    }));
    // 术语页章节
    const g = glossList();
    const gchs = Array.from(new Set(g.map(x => Number(x.ch)).filter(n => n > 0))).sort((a, b) => a - b);
    $('#glossChips').innerHTML = '<span class="chip active" data-gch="0">全部</span>' +
      gchs.map(c => '<span class="chip" data-gch="' + c + '">Ch' + c + '</span>').join('');
    $$('#glossChips .chip').forEach(el => el.addEventListener('click', () => {
      state.ui.gch = Number(el.dataset.gch); save();
      $$('#glossChips .chip').forEach(x => x.classList.toggle('active', x === el));
      renderGlossary();
    }));
  }

  function bindGlobal() {
    $$('.tab').forEach(t => t.addEventListener('click', () => switchView(t.dataset.view)));

    $$('#scopeChips .chip').forEach(el => el.addEventListener('click', () => {
      state.ui.scope = el.dataset.scope; state.pos.main = 0; save();
      $$('#scopeChips .chip').forEach(x => x.classList.toggle('active', x === el));
      renderPractice();
    }));

    const zh = $('#zhToggle');
    zh.checked = state.ui.zh !== false;
    document.body.classList.toggle('show-zh', zh.checked);
    zh.addEventListener('change', () => { state.ui.zh = zh.checked; save(); document.body.classList.toggle('show-zh', zh.checked); });

    const st = $('#shuffleToggle');
    st.checked = !!state.ui.shuffle;
    st.addEventListener('change', () => { state.ui.shuffle = st.checked; state.ui.seed = Math.floor(Math.random() * 1e9); state.pos.main = 0; save(); renderPractice(); });

    // 错题本操作
    $('#wrongPractice').addEventListener('click', () => {
      state.ui.ch = 0; state.ui.scope = 'wrong'; state.pos.main = 0; save();
      $$('#scopeChips .chip').forEach(x => x.classList.toggle('active', x.dataset.scope === 'wrong'));
      switchView('practice');
    });
    $('#wrongExport').addEventListener('click', () => {
      const items = QUESTIONS.filter(q => state.wrong[q.id] || (state.records[q.id] && state.records[q.id].w > 0));
      if (!items.length) { alert('错题本是空的'); return; }
      const txt = items.map((q, i) => {
        const rec = state.records[q.id] || {};
        return (i + 1) + '. [Ch' + q.ch + ' ' + (q.sec || '') + '] ' + q.id + '\n' + q.q + '\n' +
          q.opts.map((o, k) => '   ' + LETTERS[k] + '. ' + o).join('\n') + '\n' +
          '   Answer: ' + q.ans.map(k => LETTERS[k]).join('') + '\n' +
          '   Explanation: ' + (q.exp || '') + '\n' +
          '   我的作答: ' + ((rec.lastAns || []).map(k => LETTERS[k]).join('') || '—') + ' · 错误次数: ' + ((rec.w) || 0) + '\n';
      }).join('\n');
      download('wrongbook_' + today() + '.txt', txt);
    });
    $('#wrongClear').addEventListener('click', () => {
      if (!confirm('确认清空错题本？做题记录中的错误次数也会一并清零（不影响其他统计）。')) return;
      state.wrong = {};
      Object.keys(state.records).forEach(k => { state.records[k].w = 0; });
      save(); renderWrong();
    });

    // 术语搜索
    $('#glossSearch').addEventListener('input', renderGlossary);

    // AI
    $('#chatSend').addEventListener('click', () => sendChat($('#chatInput').value));
    $('#chatInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); sendChat(e.target.value); }
    });
    $('#chatClear').addEventListener('click', () => { if (confirm('清空对话记录？')) { state.chat = []; save(); renderChat(); } });
    $('#aiQuickExplain').addEventListener('click', () => sendChat('请解释当前这道题：为什么这个答案正确？请给出公式与推导。'));
    $('#aiQuickWhy').addEventListener('click', () => sendChat('请逐条说明当前这道题的每个错误选项分别错在哪里，以及它们常被误选的原因。'));
    $('#aiQuickExam').addEventListener('click', () => sendChat('请总结当前这一章在本课程期末考试中的高频考点与典型题型，并列出必须记住的公式或协议字段。'));
    $('#copyPrompt').addEventListener('click', () => {
      const q = $('#ctxToggle').checked ? currentQuestion() : null;
      const txt = SYS_PROMPT + '\n\n' + (q ? qContext(q) + '\n\n' : '') + '请你以中文作答，专业术语保留英文。';
      navigator.clipboard.writeText(txt).then(() => {
        $('#aiStatus').textContent = '已复制提问模板到剪贴板';
      }).catch(() => {
        const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
        document.execCommand('copy'); ta.remove();
        $('#aiStatus').textContent = '已复制提问模板到剪贴板';
      });
    });
    $('#ctxToggle').addEventListener('change', (e) => { state.ai.ctx = e.target.checked; save(); });
    $('#streamToggle').addEventListener('change', (e) => { state.ai.stream = e.target.checked; save(); });

    // 设置
    $('#setSave').addEventListener('click', () => {
      state.ai.base = $('#setBase').value.trim();
      state.ai.key = $('#setKey').value.trim();
      state.ai.model = $('#setModel').value.trim();
      state.ai.temp = $('#setTemp').value.trim() || '0.3';
      save();
      $('#dataInfo').innerHTML = '已保存。' + (aiConfigured() ? 'AI 接口可用。' : '请把三项填全后再使用 AI 问答。');
      renderChat();
    });
    $('#setTest').addEventListener('click', async () => {
      // 测试前先把输入框内容同步进 state 并保存，避免“填了但没点保存”导致读到空配置
      state.ai.base = $('#setBase').value.trim();
      state.ai.key = $('#setKey').value.trim();
      state.ai.model = $('#setModel').value.trim();
      state.ai.temp = $('#setTemp').value.trim() || '0.3';
      save();
      if (!aiConfigured()) {
        $('#dataInfo').textContent = '请先把 Base URL / API Key / Model 三项填全，再点「测试连接」。';
        return;
      }
      $('#dataInfo').textContent = '正在测试连接…';
      try {
        const r = await callAI('回复两个字：可用', null);
        $('#dataInfo').textContent = '连接成功，模型返回：' + String(r).slice(0, 80);
      } catch (e) {
        const msg = (e && e.message ? e.message : String(e));
        $('#dataInfo').textContent = '连接失败：' + msg
          + (/HTTP 4\d\d/.test(msg) && /model/i.test(msg) ? '（请检查 Model 名称，DeepSeek 官方可用值：deepseek-chat / deepseek-reasoner）' : '');
      }
    });

    // 数据
    $('#dataExport').addEventListener('click', () => {
      download('netquiz_backup_' + today() + '.json', JSON.stringify({ v: 1, state }, null, 2));
    });
    $('#dataImport').addEventListener('click', () => $('#fileInput').click());
    $('#fileInput').addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const j = JSON.parse(rd.result);
          const s = j.state || j;
          if (!s || typeof s !== 'object' || !s.records) throw new Error('格式不正确');
          state.records = s.records || {};
          state.fav = s.fav || {};
          state.wrong = s.wrong || {};
          state.daily = s.daily || {};
          save(); fillSettings(); renderPractice();
          $('#dataInfo').textContent = '导入成功：' + Object.keys(state.records).length + ' 条做题记录。';
        } catch (err) { $('#dataInfo').textContent = '导入失败：' + err.message; }
      };
      rd.readAsText(f);
      e.target.value = '';
    });
    $('#dataReset').addEventListener('click', () => {
      if (!confirm('确认清空全部学习记录（做题进度、错题本、收藏、统计、AI 配置与对话）？此操作不可撤销。')) return;
      localStorage.removeItem(STORE_KEY);
      state = JSON.parse(JSON.stringify(DEFAULT_STATE));
      document.body.classList.add('show-zh');
      $('#zhToggle').checked = true;
      renderPractice(); fillSettings(); renderChat();
    });

    // 术语 tooltip
    const tip = $('#tipLayer');
    document.addEventListener('mouseover', (e) => {
      const el = e.target.closest && e.target.closest('.term');
      if (!el) return;
      const html = termTip(el.dataset.t);
      if (!html) return;
      tip.innerHTML = html; tip.style.display = 'block';
      const r = el.getBoundingClientRect();
      tip.style.left = Math.min(window.innerWidth - 340, Math.max(8, r.left)) + 'px';
      tip.style.top = (r.bottom + window.scrollY + 8) + 'px';
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest && e.target.closest('.term')) tip.style.display = 'none';
    });

    // 同类错题
    if ($('#simPracticeAll')) $('#simPracticeAll').addEventListener('click', () => {
      if (!SIM.length) return;
      state.ui.simMode = 'all'; state.ui.simGroup = ''; state.pos.sim = 0; save(); renderSim();
    });
    if ($('#simBackList')) $('#simBackList').addEventListener('click', () => {
      state.ui.simMode = 'list'; save(); renderSim();
    });
    if ($('#simExport')) $('#simExport').addEventListener('click', exportSim);

    // 快捷键
    document.addEventListener('keydown', (e) => {
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) return;
      if (!/^view-practice$/.test(($('#view-practice').style.display === 'none') ? 'hidden' : 'view-practice')) return;
      const list = currentList();
      const i = state.pos.main | 0;
      const q = list[i];
      if (!q) return;
      const card = $('.qcard', qHost());
      if (!card) return;
      if (/^[a-f]$/i.test(e.key)) {
        const k = e.key.toUpperCase().charCodeAt(0) - 65;
        if (k < q.opts.length) {
          e.preventDefault();
          const el = $('.opt[data-k="' + k + '"]', card);
          if (el && !el.classList.contains('locked')) el.click();
        }
      } else if (e.key === 'ArrowRight') { e.preventDefault(); go(list, i + 1, 'main'); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(list, i - 1, 'main'); }
      else if (e.key === 'Enter') {
        const btn = $('[data-act="submit"]', card) || $('[data-act="next"]', card);
        if (btn) { e.preventDefault(); btn.click(); }
      } else if (e.key === 'k' || e.key === 'K') {
        if (state.fav[q.id]) delete state.fav[q.id]; else state.fav[q.id] = now();
        save(); renderPractice();
      }
    });
  }

  /* ---------------- 启动 ---------------- */
  function boot() {
    loadState();
    QUESTIONS = collectBank();
    SIM = collectSim();
    buildTermMap();
    if (!QUESTIONS.length) {
      $('#qHost').innerHTML = '<div class="empty">没有读到题库。请确认 questions_ch1.js … questions_chN.js 与本页面在同一目录，且通过 http 访问（直接双击 file:// 打开也能用）。</div>';
    }
    buildChapterChips();
    bindGlobal();
    $('#ctxToggle').checked = state.ai.ctx !== false;
    $('#streamToggle').checked = state.ai.stream !== false;
    document.body.classList.toggle('show-zh', state.ui.zh !== false);
    const scopeChip = $('#scopeChips .chip[data-scope="' + (state.ui.scope || 'all') + '"]');
    if (scopeChip) { $$('#scopeChips .chip').forEach(x => x.classList.remove('active')); scopeChip.classList.add('active'); }
    renderPractice();
    renderSim();
    fillSettings();
    renderChat();
  }

  /* 题库/术语表补全后：重新收集并刷新界面（不重复绑定全局事件，__BOOTED 不再阻断补全路径） */
  function refreshBank() {
    var prevId = null;
    try {
      var oldList = currentList();
      if (oldList.length) prevId = oldList[Math.min(Math.max(0, state.pos.main | 0), oldList.length - 1)].id;
    } catch (e) { prevId = null; }
    QUESTIONS = collectBank();
    SIM = collectSim();
    buildTermMap();
    if (!QUESTIONS.length) return;
    var list = currentList();
    if (prevId) {
      var k = list.findIndex(function (q) { return q.id === prevId; });
      state.pos.main = k >= 0 ? k : 0;
    }
    buildChapterChips();
    renderPractice();
    renderSim();
    var tab = $('.tab.active');
    var view = tab ? tab.dataset.view : 'practice';
    if (view === 'wrong') renderWrong();
    if (view === 'stats') renderStats();
    if (view === 'glossary') renderGlossary();
    if (view === 'settings') fillSettings();
    if (window.console) console.info('[bank] 题库已补全：' + QUESTIONS.length + ' 题，同类题 ' + (SIM ? SIM.length : 0) + ' 题');
  }

  var BOOTED = false;
  function bootOnce() {
    if (BOOTED) return;
    BOOTED = true;
    window.__BOOTED = true;
    boot();
  }

  function start() {
    if (window.__BANK_READY) { bootOnce(); return; }
    document.addEventListener('bank-ready', function () {
      if (BOOTED) refreshBank(); else bootOnce();
    });
    if (window.__LOADER_ACTIVE) {
      // 极端兜底（仅加载器卡死时生效）：不抢跑、不置 __BANK_READY，题库补齐后由 bank-ready 重新收集并重渲染
      setTimeout(function () { if (!BOOTED) bootOnce(); }, 20000);
      return;
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootOnce);
    else bootOnce();
  }
  start();
})();
