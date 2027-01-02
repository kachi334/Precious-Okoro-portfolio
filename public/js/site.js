// Light and dark mode, plus the Payr, BrightNest, and Voxra prototypes.
// HTML says what to update: data-on="name" (click), data-t="name" (text), data-b-style="..." (attribute with {{name}} slots).
(() => {
const root = document.documentElement;
const s = {dark: root.dataset.theme === 'dark', nav: false, p: 'Ask', undo: false, pick: '', a: '', b: '', hand: '', cap: 1000, bn: 2, v: 0, rev: true};
const values = () => {
const set = (o) => () => { Object.assign(s, o); draw(); }, on = (b, v) => b ? (v || 'block') : 'none';
const T = {"light": {"bg": "#fffaf0", "fg": "#141414", "mu": "#5c564c", "ln": "#d8cfba", "pen": "#c2361a"}, "dark": {"bg": "#141414", "fg": "#f4efe1", "mu": "#b3ab9c", "ln": "#3a3732", "pen": "#ff8a6b"}}, t = s.dark ? T.dark : T.light;
const D = [["We are sorry your purchase is outside the refund window.","RECOVERY-002","Apologizes for the policy, not the outcome.","I’m sorry I can’t give you a refund."],["Your payment will always go through instantly.","TRUST-001","Makes an absolute performance claim.","Most payments arrive within a few seconds."],["Completion of your verification is required.","CLARITY-001","Uses a noun where a concrete verb is more direct.","Verify your identity to continue."]];
const N = ["Ask what it costs","Share a name and number","See the recap","Confirm the recap","Start again"], d = D[s.v];
const out = {...t, sun: on(s.dark), moon: on(!s.dark), label: s.dark ? 'Switch to light mode' : 'Switch to dark mode', flip: set({dark: !s.dark}),
navCls: s.nav ? 'nv open' : 'nv', navLabel: s.nav ? 'Close menu' : 'Open menu', navExpanded: s.nav ? 'true' : 'false', menuIcon: on(!s.nav), closeIcon: on(s.nav), navToggle: set({nav: !s.nav}),
pUndoBtn: on(!s.undo), pUndone: on(s.undo), pUndo: set({undo: true}), pChoose: on(!s.pick), pChosen: on(s.pick), pPick: s.pick, pA: s.a, pB: s.b,
pSplit: set({pick: 'Split it $400 each', a: '+$400', b: '+$400'}), pFund: set({pick: 'Put all in Emergency Fund', a: '+$800', b: '$0'}), pTrip: set({pick: 'Put all in Lagos trip', a: '$0', b: '+$800'}),
pHBtn: on(!s.hand), pHDone: on(s.hand), pHPick: s.hand, pAdv: set({hand: 'Connect me to an advisor'}), pHold: set({hand: 'Hold it for now'}),
pCap: '$' + s.cap.toLocaleString('en-US'), pBar: (s.cap / 20) + '%', pLess: set({cap: Math.max(0, s.cap - 200)}), pMore: set({cap: Math.min(2000, s.cap + 200)}),
pSay: s.cap >= 800 ? 'With $800 safe to save, Payr moves it and tells you.' : 'With $800 safe to save, Payr asks you first.',
b1: on(s.bn > 0), b2: on(s.bn > 1), b3: on(s.bn > 2), b4: on(s.bn > 3), bBack: on(s.bn > 0 && s.bn < 4), bNext: N[s.bn], bGo: set({bn: (s.bn + 1) % 5}), bReset: set({bn: 0}),
vN: s.v + 1, vDraft: d[0], vRule: d[1], vWhy: d[2], vFix: d[3], vCls: s.rev ? 'rv' : 'nr', vWait: on(!s.rev), vDone: on(s.rev), vBtn: s.rev ? 'Try the next draft' : 'Review this draft', vGo: s.rev ? set({v: (s.v + 1) % 3, rev: false}) : set({rev: true})};
['Act','Ask','Hand','Rec','Lim'].forEach((k) => { const a = s.p === k; out['p' + k] = on(a, 'flex'); out['b' + k] = a ? '#141414' : 'transparent'; out['f' + k] = a ? '#fffaf0' : '#141414'; out['go' + k] = set({p: k, undo: false, pick: '', hand: ''}); });
return out;
};
let v;
function draw() {
  v = values();
  if (s.dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
  const put = (t) => t.replace(/\{\{(\w+)\}\}/g, (_, k) => v[k]);
  for (const name of ['style', 'class', 'aria-label', 'aria-expanded']) {
    for (const el of document.querySelectorAll('[data-b-' + name + ']')) {
      const next = put(el.getAttribute('data-b-' + name));
      if (el.getAttribute(name) !== next) el.setAttribute(name, next);
    }
  }
  for (const el of document.querySelectorAll('[data-t]')) { const t = String(v[el.dataset.t]); if (el.textContent !== t) el.textContent = t; }
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-on]'); if (!b) return;
  v[b.dataset.on]();
  if (b.dataset.on === 'flip') try { localStorage.setItem('site-theme', s.dark ? 'dark' : 'light'); } catch (e) {}
});
draw();
})();
