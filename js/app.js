/* Pilote — logique de l'appli. Aucune dépendance. Données stockées dans le navigateur. */
(function () {
  "use strict";
  const D = window.DATA;
  const KEY = "maitre-claude-v1"; /* clé historique conservée pour ne pas perdre la progression déjà enregistrée */
  const $ = (s, r = document) => r.querySelector(s);
  const main = $("#main");

  /* ---------- Utilitaires ---------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s).normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  const today = () => new Date().toLocaleDateString("sv-SE");
  const daysBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
  const uid = () => Math.random().toString(36).slice(2, 10);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const plural = (n, un, plus) => (n > 1 ? plus : un);

  const ICON = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/>',
    map: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H14a3.5 3.5 0 0 1 0 7h-4a3.5 3.5 0 0 0 0 7"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
    more: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
    next: '<path d="m9 5 7 7-7 7"/>',
    back: '<path d="m15 5-7 7 7 7"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    copy: '<rect x="8" y="8" width="11" height="12" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',
    trash: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" stroke="none"/>'
  };
  const svg = (n, extra = "") => `<svg viewBox="0 0 24 24" aria-hidden="true" ${extra}>${ICON[n]}</svg>`;

  /* ---------- État ---------- */
  const blank = () => ({ done: {}, exo: {}, prompts: [], journal: [], check: {}, activity: [], defi: {}, cards: {}, proj: {}, theme: "auto" });
  let S = blank();
  try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(blank(), JSON.parse(raw)); } catch (e) { /* stockage indisponible */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Impossible de sauvegarder : le stockage du navigateur est bloqué."); } };
  const touch = () => { const t = today(); if (!S.activity.includes(t)) S.activity.push(t); save(); };

  const allLessons = D.modules.flatMap((m) => m.lessons.map((l) => Object.assign({ mod: m }, l)));
  const lessonById = (id) => allLessons.find((l) => l.id === id);
  const modById = (id) => D.modules.find((m) => m.id === id);
  const lineVar = (l) => `var(--${l})`;

  function streak() {
    const set = new Set(S.activity);
    let d = new Date();
    if (!set.has(d.toLocaleDateString("sv-SE"))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (set.has(d.toLocaleDateString("sv-SE"))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  const doneCount = () => Object.keys(S.done).length;
  const modProgress = (m) => m.lessons.filter((l) => S.done[l.id]).length;
  const INTERVALS = [1, 3, 7, 14, 30];
  function dueReviews() {
    return allLessons.filter((l) => {
      const d = S.done[l.id];
      return d && daysBetween(d.last, today()) >= INTERVALS[Math.min(d.reviews, INTERVALS.length - 1)];
    });
  }
  const projDone = (p) => (S.proj[p.id] || []).filter(Boolean).length;
  const weekKey = () => String(Math.floor(Date.now() / 6048e5));
  const defiText = () => D.defis[Number(weekKey()) % D.defis.length];

  function badges() {
    const st = streak();
    return [
      { id: "b1", t: "Premier départ", d: "Terminer une leçon", ok: doneCount() >= 1 },
      { id: "b2", t: "Ligne 1 bouclée", d: "Module Fonctionnement", ok: modProgress(D.modules[0]) === D.modules[0].lessons.length },
      { id: "b3", t: "Ligne 2 bouclée", d: "Module Prompts", ok: modProgress(D.modules[1]) === D.modules[1].lessons.length },
      { id: "b4", t: "Ligne 3 bouclée", d: "Module Claude Code", ok: modProgress(D.modules[2]) === D.modules[2].lessons.length },
      { id: "b5", t: "Trois jours d'affilée", d: "Série de 3 jours", ok: st >= 3 },
      { id: "b6", t: "Une semaine", d: "Série de 7 jours", ok: st >= 7 },
      { id: "b7", t: "Collectionneur", d: "5 prompts enregistrés", ok: S.prompts.length >= 5 },
      { id: "b8", t: "Mission accomplie", d: "Terminer un mini-projet", ok: D.projets.some((p) => projDone(p) === p.etapes.length) }
    ];
  }

  /* ---------- Retours visuels ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }
  function celebrate(color) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = document.createElement("div"); box.className = "celebrate"; box.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 16; i++) {
      const p = document.createElement("i"); const a = (i / 16) * Math.PI * 2; const r = 90 + Math.random() * 110;
      p.style.setProperty("--x", Math.cos(a) * r + "px"); p.style.setProperty("--y", Math.sin(a) * r - 60 + "px"); p.style.setProperty("--c", color);
      box.appendChild(p);
    }
    document.body.appendChild(box); setTimeout(() => box.remove(), 1000);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast("Copié"); }
    catch (e) {
      const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast("Copié"); } catch (e2) { toast("Copie impossible : sélectionne le texte à la main."); }
      ta.remove();
    }
  }

  /* ---------- Carte du réseau ---------- */
  const SHORT = { "1.1": "Tokens", "1.2": "Contexte", "1.3": "Limites", "1.4": "Modèles", "1.5": "Sécurité", "2.1": "Prompt", "2.2": "Exemples", "2.3": "Itérer", "2.4": "Projets", "2.5": "Outils web", "2.6": "Plateformes", "3.1": "Claude Code", "3.2": "CLAUDE.md", "3.3": "Mode plan", "3.4": "GitHub", "3.5": "Bugs", "3.6": "Tests" };
  function mapSvg() {
    const W = 360, xs = [64, 180, 296], rowH = 104, headH = 52;
    const next = allLessons.find((l) => !S.done[l.id]);
    let y = 44, body = "", prevEnd = null;
    D.modules.forEach((m, i) => {
      const c = lineVar(m.ligne);
      body += `<text class="line-name" x="24" y="${y}" style="fill:${c}">Ligne ${i + 1}, ${esc(m.court)}</text>`;
      y += headH - 14;
      let lastDone = -1; m.lessons.forEach((l, k) => { if (S.done[l.id] && lastDone === k - 1) lastDone = k; });
      const rows = Math.ceil(m.lessons.length / 3);
      if (prevEnd !== null) body += `<path d="M338 ${prevEnd}V${y}" fill="none" stroke="var(--line)" stroke-width="3" stroke-dasharray="1 8" stroke-linecap="round"/>`;
      for (let r = 0; r < rows; r++) {
        const a = r * 3, b = Math.min(a + 2, m.lessons.length - 1); const cnt = b - a;
        body += `<path class="rail todo" d="M${xs[0]} ${y}H${xs[cnt]}" style="stroke:${c}"/>`;
        if (lastDone >= a) body += `<path class="rail" d="M${xs[0]} ${y}H${xs[Math.min(lastDone, b) - a]}" style="stroke:${c}"/>`;
        if (r < rows - 1) {
          const y2 = y + rowH; const d = `M${xs[2]} ${y}H328Q338 ${y} 338 ${y + 10}V${y2 - 10}Q338 ${y2} 328 ${y2}H${xs[0]}`;
          body += `<path class="rail todo" d="${d}" style="stroke:${c}"/>`;
          if (lastDone > b) body += `<path class="rail" d="${d}" style="stroke:${c}"/>`;
        }
        for (let k = a; k <= b; k++) {
          const l = m.lessons[k]; const done = !!S.done[l.id]; const isNext = next && next.id === l.id; const x = xs[k - a];
          body += `<g class="st ${done ? "done" : ""}" style="--c:${c}" tabindex="0" role="link" data-go="#/lecon/${l.id}" aria-label="Leçon ${l.id}, ${esc(l.titre)}${done ? ", terminée" : isNext ? ", prochaine étape" : ""}">
            <circle class="o" cx="${x}" cy="${y}" r="${isNext ? 17 : 14}" style="stroke:${c}"/><circle class="i" cx="${x}" cy="${y}" r="${done ? 8 : isNext ? 6 : 0}" ${isNext && !done ? `style="fill:${c}"` : ""}/>
            <rect x="${x - 40}" y="${y - 28}" width="80" height="84" fill="transparent"/>
            <text x="${x}" y="${y + 36}" text-anchor="middle">${esc(SHORT[l.id])}</text><text class="sub" x="${x}" y="${y + 52}" text-anchor="middle">${l.id}</text></g>`;
        }
        if (r < rows - 1) y += rowH;
      }
      prevEnd = y + 10; y += rowH - 6;
    });
    body += `<text class="line-name" x="24" y="${y}" style="fill:var(--ink-3)">Lignes suivantes, en préparation</text>`;
    body += `<path d="M64 ${y + 24}H296" fill="none" stroke="var(--line)" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 12"/>`;
    body += `<text x="24" y="${y + 56}" style="fill:var(--ink-3);font:400 13px var(--f-text)">Skills et plugins, agents, contenu, applis pro, idées</text>`;
    return `<svg class="map" viewBox="0 0 ${W} ${y + 72}" role="group" aria-label="Carte des trois lignes de formation">${body}</svg>`;
  }

  /* ---------- Vues ---------- */
  const views = {};
  const header = (title) => `<div class="row between"><span class="small muted">${esc(title)}</span><a class="btn btn-quiet" href="#/recherche" aria-label="Rechercher">${svg("search", 'style="width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round"')}</a></div>`;

  views.home = () => {
    const st = streak(); const due = dueReviews(); const nextL = allLessons.find((l) => !S.done[l.id]);
    const defiDone = !!S.defi[weekKey()];
    return `<div class="view">${header("Pilote")}
      <div class="hello"><h1>Qu'est-ce que tu veux maîtriser aujourd'hui ?</h1>
      <p>Choisis un objectif. L'appli te guide leçon courte, exercice, quiz.</p>
      <div class="streak"><span><b>${st}</b>${plural(st, "jour d'affilée", "jours d'affilée")}</span><span><b>${doneCount()}</b>sur ${allLessons.length} leçons</span></div></div>
      <ul class="goals">${D.objectifs.map((g) => `<li><button class="goal" style="--c:${lineVar(g.ligne)}" data-act="goal" data-id="${g.id}"><span class="dot"></span><span><strong>${esc(g.titre)}${g.bientot ? '<span class="soon">version 2</span>' : ""}</strong><span class="d">${esc(g.detail)}</span></span>${svg("next")}</button></li>`).join("")}</ul>
      ${due.length ? `<section class="band"><h3>À réviser</h3><p class="muted">${due.length} ${plural(due.length, "leçon", "leçons")} à revoir pour que ça reste en tête.</p><div class="actions"><a class="btn btn-primary" href="#/lecon/${due[0].id}?r=1">Réviser ${esc(SHORT[due[0].id])}</a></div></section>` : ""}
      <section class="band"><h3>Défi de la semaine</h3><p>${esc(defiText())}</p><div class="actions"><label class="row" style="gap:12px;cursor:pointer"><input class="check" type="checkbox" data-act="defi" ${defiDone ? "checked" : ""}> Défi relevé</label></div></section>
      ${nextL ? `<div class="actions"><a class="btn btn-line" href="#/lecon/${nextL.id}">Reprendre où j'en suis : ${esc(SHORT[nextL.id])}</a></div>` : ""}</div>`;
  };

  views.carte = () => `<div class="view">${header("Carte")}<h1>Ton réseau</h1><p class="muted" style="margin-top:12px">Chaque ligne est un module, chaque gare une leçon. Touche une gare pour y aller.</p>
    <div class="map-wrap">${mapSvg()}</div>
    ${D.modules.map((m) => { const n = modProgress(m); return `<section class="mod" style="--c:${lineVar(m.ligne)}"><header><h2>${esc(m.titre)}</h2><span class="small muted">${n}/${m.lessons.length}</span></header><p class="muted small">${esc(m.resume)}</p><div class="gauge" role="progressbar" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="${m.lessons.length}"><i style="width:${(n / m.lessons.length) * 100}%"></i></div><ul class="lessons">${m.lessons.map((l) => `<li class="${S.done[l.id] ? "done" : ""}"><button data-go="#/lecon/${l.id}"><span class="tick">${svg("check")}</span><span>${esc(l.titre)}</span><small>${l.duree} min</small></button></li>`).join("")}</ul></section>`; }).join("")}
    <h2 style="margin-top:32px">Badges</h2><div class="badges">${badges().map((b) => `<div class="badge ${b.ok ? "" : "off"}"><b>${esc(b.t)}</b>${esc(b.d)}</div>`).join("")}</div></div>`;

  /* Leçon */
  let LS = null;
  views.lecon = (id, q) => {
    const L = lessonById(id); if (!L) return views.notfound();
    const review = q.get("r") === "1"; const total = L.sections.length + 2;
    if (!LS || LS.id !== id) LS = { id, step: review ? total - 1 : 0, ans: {}, perm: L.quiz.map((qq) => shuffle(qq.o.map((_, j) => j))) };
    const c = lineVar(L.mod.ligne); const step = LS.step; let body = "", actions = "";
    if (step < L.sections.length) {
      body = `<p class="kicker">Leçon ${L.id}, ${L.duree} min</p><h1 style="font-size:clamp(30px,7vw,44px)">${esc(L.titre)}</h1><div class="lesson-body">${step === 0 ? `<p class="muted">${esc(L.objectif)}</p>` : ""}${L.sections[step]}</div>`;
      actions = `<button class="btn btn-primary" data-act="step" data-d="1">Continuer ${svg("next")}</button>`;
    } else if (step === L.sections.length) {
      const ex = L.exercice; const ck = S.exo[L.id] || [];
      body = `<p class="kicker">Exercice</p><h2>À faire pour de vrai</h2><div class="lesson-body"><p>${esc(ex.consigne)}</p></div><div class="promptbox">${esc(ex.prompt)}</div>
        <div class="row" style="margin-top:16px"><button class="btn btn-line" data-act="copy-ex">${svg("copy")} Copier</button><button class="btn btn-line" data-act="save-ex">Garder dans mes prompts</button></div>
        <h3 style="margin-top:32px">Tu as réussi si…</h3><ul class="criteria">${ex.criteres.map((t, i) => `<li><label><input type="checkbox" data-act="crit" data-i="${i}" ${ck[i] ? "checked" : ""}><span>${esc(t)}</span></label></li>`).join("")}</ul>`;
      actions = `<button class="btn btn-primary" data-act="step" data-d="1">Passer au quiz ${svg("next")}</button>`;
    } else {
      const answered = Object.keys(LS.ans).length; const right = L.quiz.filter((qq, i) => LS.ans[i] === qq.b).length; const fin = answered === L.quiz.length;
      body = `<p class="kicker">Quiz, ${L.quiz.length} questions</p>${L.quiz.map((qq, i) => `<div class="q"><h3>${esc(qq.q)}</h3>${LS.perm[i].map((j) => { const o = qq.o[j]; const a = LS.ans[i]; const cls = a === undefined ? "" : j === qq.b ? "good" : j === a ? "bad" : ""; return `<button class="opt ${cls}" data-act="opt" data-q="${i}" data-o="${j}" ${a !== undefined ? "disabled" : ""}>${esc(o)}</button>`; }).join("")}${LS.ans[i] !== undefined ? `<p class="why">${esc(qq.e)}</p>` : ""}</div>`).join("")}`;
      if (fin) {
        const nx = allLessons[allLessons.findIndex((x) => x.id === L.id) + 1];
        body += `<div class="band" style="margin-top:32px"><h3>${right}/${L.quiz.length} ${right === L.quiz.length ? "Sans faute" : "À retenir pour la prochaine fois"}</h3><p class="muted">${S.done[L.id] ? "Leçon déjà terminée. Ta révision est enregistrée." : "Termine la leçon pour valider ta gare."}</p></div>`;
        actions = `<button class="btn btn-primary" data-act="finish">${S.done[L.id] && !review ? "Retour à la carte" : "Terminer la leçon"}</button>${nx ? `<a class="btn btn-line" href="#/lecon/${nx.id}">Leçon suivante</a>` : ""}`;
      }
    }
    return `<div class="view" style="--c:${c}"><div class="crumb"><button class="back" data-act="back" aria-label="Retour">${svg("back")}</button><div class="steps" aria-hidden="true">${Array.from({ length: total }, (_, i) => `<i class="${i <= step ? "on" : ""}"></i>`).join("")}</div></div>${body}<div class="actions">${actions}</div></div>`;
  };

  /* Prompts */
  let promptFilter = "";
  views.prompts = () => {
    const list = S.prompts.filter((p) => !promptFilter || norm(p.titre + " " + p.texte).includes(norm(promptFilter)));
    return `<div class="view">${header("Mes prompts")}<h1>Mes meilleurs prompts</h1>
      <details style="margin-top:24px" ${S.prompts.length ? "" : "open"}><summary class="btn btn-line" style="list-style:none">Ajouter un prompt</summary>
      <form data-form="prompt" class="stack"><label class="f">Titre<input type="text" name="titre" required maxlength="80" placeholder="Ex. Brief d'appli pro"></label><label class="f">Le prompt<textarea name="texte" required placeholder="Colle ici ton prompt"></textarea></label><button class="btn btn-primary" type="submit">Enregistrer</button></form></details>
      ${S.prompts.length > 3 ? `<label class="f">Filtrer<input type="search" value="${esc(promptFilter)}" data-act="pfilter" placeholder="Un mot du titre ou du texte"></label>` : ""}
      ${S.prompts.length === 0 ? `<div class="empty">${svg("pen")}<p>Aucun prompt pour l'instant. Enregistre ici ceux qui marchent, ou garde-les depuis un exercice.</p></div>` : `<ul class="items" style="margin-top:24px">${list.map((p) => `<li><div class="row between"><h3>${esc(p.titre)}</h3><span class="stars" role="group" aria-label="Note">${[1, 2, 3, 4, 5].map((n) => `<button data-act="rate" data-id="${p.id}" data-n="${n}" aria-pressed="${(p.note || 0) >= n}" aria-label="${n} sur 5">${svg("star")}</button>`).join("")}</span></div><div class="promptbox">${esc(p.texte)}</div><div class="row" style="margin-top:8px"><button class="btn btn-quiet" data-act="copy-p" data-id="${p.id}">${svg("copy")} Copier</button><button class="btn btn-quiet" data-act="del-p" data-id="${p.id}">${svg("trash")} Supprimer</button></div></li>`).join("")}</ul>${list.length === 0 ? '<p class="muted" style="margin-top:16px">Aucun prompt ne correspond à ce filtre.</p>' : ""}`}</div>`;
  };

  views.glossaire = () => `<div class="view">${header("Glossaire")}<h1>Glossaire</h1><dl class="gloss">${Object.values(D.glossaire).sort((a, b) => a[0].localeCompare(b[0], "fr")).map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join("")}</dl></div>`;

  views.plus = () => {
    const rows = [["#/projets", "Mini-projets", "Un livrable concret, étape par étape."], ["#/generateur", "Générateur de prompts", "Remplis cinq champs, copie le prompt."], ["#/cartes", "Cartes de révision", "Retiens le vocabulaire, au bon moment."], ["#/bac", "Bac à sable de prompts", "Teste un prompt et vois ce qui lui manque."], ["#/galerie", "Avant et après", "Des demandes floues transformées en demandes pro."], ["#/tokens", "Calculateur de tokens", "Estime le poids d'un texte."], ["#/checklist", "Checklist qualité", "À passer avant de valider une appli."], ["#/carnet", "Carnet de bord", "Ce que tu as construit, ce qui a marché."], ["#/veille", "Veille", "Ce que le public cherche en ce moment."], ["#/recherche", "Recherche", "Dans les leçons, le glossaire et tes prompts."], ["#/reglages", "Réglages", "Thème, export et import de tes données."]];
    return `<div class="view">${header("Plus")}<h1>Plus d'outils</h1><ul class="goals">${rows.map(([h, t, d]) => `<li><button class="goal" style="--c:var(--primary)" data-go="${h}"><span class="dot"></span><span><strong>${t}</strong><span class="d">${d}</span></span>${svg("next")}</button></li>`).join("")}</ul></div>`;
  };

  const sub = (t, body) => `<div class="view"><div class="crumb"><button class="back" data-act="back-plus" aria-label="Retour">${svg("back")}</button><span class="muted">Plus</span></div><h1 style="font-size:clamp(30px,7vw,44px)">${t}</h1>${body}</div>`;

  /* Bac à sable : repérage automatique, pas un jugement */
  const CRIT = [
    ["Contexte", /(je suis|je gere|je g[eè]re|mon projet|ma chaine|ma cha[iî]ne|contexte|public|pour (ma|mon|mes|des|une|un) )/i],
    ["Objectif", /(je veux|objectif|j'aimerais|cr[ée]e|[ée]cris|r[ée]dige|propose|g[ée]n[èe]re|analyse|explique|r[ée]sume|compare)/i],
    ["Données", /(voici|ci-dessous|ci-joint|joint|donn[ée]es|:\s*[«"“]|\[[^\]]+\])/i],
    ["Format", /(liste|tableau|lignes?|mots|caract[èe]res|[ée]tapes?|format|titres?|points?|parties|minutes?)/i],
    ["Contraintes", /([ée]vite|sans |ne pas|interdit|maximum|max\b|au moins|ton |style|pas de )/i]
  ];
  views.bac = () => sub("Bac à sable", `<p class="muted" style="margin-top:12px">Écris un prompt : l'outil repère les cinq ingrédients. C'est un repérage automatique par mots-clés, pas un jugement. Ton texte reste dans ton navigateur.</p><label class="f">Ton prompt<textarea id="sand" placeholder="Je gère une chaîne sur… Écris… Format : …"></textarea></label><div id="sandout" style="margin-top:16px"></div>`);
  function sandUpdate() {
    const t = $("#sand").value; const res = CRIT.map(([n, r]) => [n, r.test(t)]); const k = res.filter((x) => x[1]).length;
    $("#sandout").innerHTML = t.trim() ? `<div class="score" aria-hidden="true">${res.map((x) => `<i class="${x[1] ? "on" : ""}"></i>`).join("")}</div><p style="margin-top:12px"><strong>${k}/5 ingrédients repérés.</strong></p><ul class="criteria">${res.map(([n, ok]) => `<li><label style="cursor:default"><input type="checkbox" class="check" disabled ${ok ? "checked" : ""}><span>${n}${ok ? "" : ", à ajouter ?"}</span></label></li>`).join("")}</ul>` : "";
  }

  views.galerie = () => sub("Avant et après", D.galerie.map((g) => `<section class="mod"><h2 style="font-size:22px">${esc(g.titre)}</h2><div class="pair"><div class="bad"><b>Avant</b>${esc(g.avant)}</div><div class="good"><b>Après</b>${esc(g.apres)}</div></div><p class="muted small" style="margin-top:12px">${esc(g.effet)}</p></section>`).join(""));

  views.tokens = () => sub("Calculateur de tokens", `<p class="muted" style="margin-top:12px">Colle un texte pour estimer son poids. Repère : environ 1 token pour 3 à 4 caractères. L'estimation est approximative, le compte exact dépend du modèle.</p><label class="f">Ton texte<textarea id="tk" placeholder="Colle un prompt ou une réponse"></textarea></label><div id="tkout" style="margin-top:24px"></div>`);
  function tokUpdate() {
    const t = $("#tk").value; const c = [...t].length; const w = (t.trim().match(/\S+/g) || []).length;
    $("#tkout").innerHTML = c ? `<div class="gauge-big">${Math.ceil(c / 4)} à ${Math.ceil(c / 3)}</div><p class="muted">tokens estimés</p><p class="small muted" style="margin-top:12px">${c} caractères, ${w} ${plural(w, "mot", "mots")}</p>` : `<div class="empty">${svg("pen")}<p>Colle un texte pour voir son poids.</p></div>`;
  }

  views.checklist = () => sub("Checklist qualité", `<p class="muted" style="margin-top:12px">À passer avant de valider n'importe quelle appli.</p><ul class="criteria" style="margin-top:16px">${D.checklist.map((t, i) => `<li><label><input type="checkbox" data-act="cl" data-i="${i}" ${S.check[i] ? "checked" : ""}><span>${esc(t)}</span></label></li>`).join("")}</ul><div class="actions"><button class="btn btn-line" data-act="cl-reset">Décocher pour une nouvelle appli</button></div>`);

  views.carnet = () => sub("Carnet de bord", `<details ${S.journal.length ? "" : "open"} style="margin-top:16px"><summary class="btn btn-line" style="list-style:none">Nouvelle note</summary><form data-form="journal" class="stack"><label class="f">Titre<input type="text" name="titre" required maxlength="80" placeholder="Ex. Appli voyages, version 1"></label><label class="f">Ce qui a marché, ce qui a échoué<textarea name="texte" required></textarea></label><button class="btn btn-primary" type="submit">Enregistrer</button></form></details>${S.journal.length === 0 ? `<div class="empty">${svg("book")}<p>Aucune note. Écris ce que tu construis et ce que tu apprends, ça servira pour la suite.</p></div>` : `<ul class="items" style="margin-top:24px">${S.journal.slice().reverse().map((j) => `<li><p class="small muted">${esc(j.date)}</p><h3>${esc(j.titre)}</h3><p style="white-space:pre-wrap">${esc(j.texte)}</p><button class="btn btn-quiet" data-act="del-j" data-id="${j.id}">${svg("trash")} Supprimer</button></li>`).join("")}</ul>`}`);

  /* Générateur de prompts */
  const GEN = [["contexte", "Contexte", "Je gère une chaîne sur… pour un public de…"], ["objectif", "Objectif", "Écris… Analyse… Propose…"], ["donnees", "Données", "Voici le texte ou les chiffres à utiliser"], ["format", "Format", "Liste de 5 points, 200 mots, tableau…"], ["contraintes", "Contraintes", "Ton direct, sans emoji, 60 caractères maximum…"]];
  const genBuild = () => {
    const lines = GEN.map(([k, n]) => { const el = $("#gen-" + k); return el && el.value.trim() ? n + " : " + el.value.trim() : ""; }).filter(Boolean);
    if ($("#gen-ask") && $("#gen-ask").checked) lines.push("Si un point est ambigu, pose-moi des questions avant de répondre.");
    return lines.join("\n");
  };
  function genUpdate() { const t = genBuild(); $("#genout").textContent = t || "Ton prompt apparaît ici."; $("#gen-btns").hidden = !t; }
  views.generateur = () => sub("Générateur de prompts", `<p class="muted" style="margin-top:12px">Remplis ce que tu sais, les champs vides sont ignorés. Tu obtiens un prompt prêt à copier.</p>${GEN.map(([k, n, ph]) => `<label class="f" for="gen-${k}">${n}</label><textarea id="gen-${k}" data-gen style="min-height:88px" placeholder="${esc(ph)}"></textarea>`).join("")}<label class="row" style="gap:12px;margin-top:16px;cursor:pointer"><input class="check" id="gen-ask" data-gen type="checkbox"> Qu'il me pose des questions si c'est ambigu</label><h3 style="margin-top:24px">Ton prompt</h3><div class="promptbox" id="genout">Ton prompt apparaît ici.</div><div class="row" id="gen-btns" style="margin-top:16px" hidden><button class="btn btn-primary" data-act="gen-copy">${svg("copy")} Copier</button><button class="btn btn-line" data-act="gen-save">Garder dans mes prompts</button></div>`);

  /* Mini-projets */
  views.projets = (arg) => {
    const p = D.projets.find((x) => x.id === arg);
    if (!p) return sub("Mini-projets", `<p class="muted" style="margin-top:12px">Un livrable concret, étape par étape. Coche au fur et à mesure.</p><ul class="items" style="margin-top:24px">${D.projets.map((x) => { const n = projDone(x); return `<li style="--c:${lineVar(x.ligne)}"><button class="goal" data-go="#/projets/${x.id}" style="--c:${lineVar(x.ligne)}"><span class="dot"></span><span><strong>${esc(x.titre)}</strong><span class="d">${esc(x.resume)}</span><span class="d">${n}/${x.etapes.length} étapes</span></span>${svg("next")}</button></li>`; }).join("")}</ul>`);
    const n = projDone(p); const ck = S.proj[p.id] || [];
    return `<div class="view" style="--c:${lineVar(p.ligne)}"><div class="crumb"><button class="back" data-go="#/projets" aria-label="Retour aux projets">${svg("back")}</button><span class="muted">Mini-projets</span></div><h1 style="font-size:clamp(28px,6.5vw,40px)">${esc(p.titre)}</h1><p class="muted" style="margin-top:12px">${esc(p.resume)}</p><div class="gauge" role="progressbar" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="${p.etapes.length}" style="margin-top:16px"><i style="width:${(n / p.etapes.length) * 100}%"></i></div>
      <ul class="criteria">${p.etapes.map((e, i) => `<li><label><input type="checkbox" data-act="pstep" data-p="${p.id}" data-i="${i}" ${ck[i] ? "checked" : ""}><span>${esc(e.t)}</span></label>${e.p ? `<div class="row" style="margin:0 0 8px 36px"><button class="btn btn-quiet" data-act="pcopy" data-p="${p.id}" data-i="${i}">${svg("copy")} Copier le prompt</button></div>` : ""}</li>`).join("")}</ul>
      ${n === p.etapes.length ? `<div class="band"><h3>Projet terminé</h3><p class="muted">Note dans ton carnet de bord ce que tu as appris.</p><div class="actions"><a class="btn btn-primary" href="#/carnet">Ouvrir le carnet</a></div></div>` : ""}</div>`;
  };

  /* Cartes de révision (glossaire, répétition espacée) */
  let CS = { shown: false };
  const addDays = (t, n) => { const d = new Date(t); d.setDate(d.getDate() + n); return d.toLocaleDateString("sv-SE"); };
  const dueCards = () => Object.keys(D.glossaire).filter((id) => !S.cards[id] || S.cards[id].due <= today());
  views.cartes = () => {
    const due = dueCards(); const total = Object.keys(D.glossaire).length;
    if (!due.length) return sub("Cartes de révision", `<div class="empty">${svg("book")}<p>Rien à réviser aujourd'hui. Reviens demain : les cartes reviennent au bon moment.</p><a class="btn btn-primary" href="#/glossaire">Voir le glossaire</a></div>`);
    const id = due[0]; const [t, d] = D.glossaire[id];
    return sub("Cartes de révision", `<p class="muted" style="margin-top:12px">${due.length} ${plural(due.length, "carte", "cartes")} à voir sur ${total}. Dis honnêtement si tu savais.</p><div class="band" style="margin-top:24px;min-height:200px"><h2>${esc(t)}</h2>${CS.shown ? `<p style="margin-top:16px">${esc(d)}</p>` : `<p class="muted" style="margin-top:16px">Tu peux la définir avec tes mots ?</p>`}</div><div class="actions">${CS.shown ? `<button class="btn btn-primary" data-act="card-know" data-id="${id}">Je savais</button><button class="btn btn-line" data-act="card-again" data-id="${id}">À revoir</button>` : `<button class="btn btn-primary" data-act="card-show">Voir la définition</button>`}</div>`);
  };

  views.veille = () => sub("Veille", `<p class="muted" style="margin-top:12px">Relevé du ${esc(D.veilleDate)}, chiffres approximatifs. Mise à jour à la main pour l'instant.</p><ul class="items" style="margin-top:24px">${D.veille.map((v) => `<li><h3>${esc(v.titre)}</h3><p style="margin-top:6px">${esc(v.texte)}</p></li>`).join("")}</ul>`);

  views.recherche = (_, q) => { const term = q.get("q") || ""; return sub("Recherche", `<label class="f">Chercher<input type="search" id="sq" value="${esc(term)}" placeholder="token, CLAUDE.md, brief…" autofocus></label><div id="sres" style="margin-top:16px"></div>`); };
  function searchUpdate() {
    const q = norm($("#sq").value.trim()); const out = $("#sres");
    if (q.length < 2) { out.innerHTML = '<p class="muted">Tape au moins deux lettres.</p>'; return; }
    const strip = (h) => h.replace(/<[^>]+>/g, " ");
    const L = allLessons.filter((l) => norm(l.titre + " " + l.objectif + " " + strip(l.sections.join(" "))).includes(q));
    const G = Object.values(D.glossaire).filter(([t, d]) => norm(t + " " + d).includes(q));
    const P = S.prompts.filter((p) => norm(p.titre + " " + p.texte).includes(q));
    const block = (t, items) => (items.length ? `<h3 style="margin-top:24px">${t}</h3><ul class="items" style="margin-top:8px">${items.join("")}</ul>` : "");
    const html = block("Leçons", L.map((l) => `<li><a href="#/lecon/${l.id}">${esc(l.titre)}</a></li>`)) + block("Glossaire", G.map(([t, d]) => `<li><strong>${esc(t)}</strong><br><span class="muted">${esc(d)}</span></li>`)) + block("Mes prompts", P.map((p) => `<li><a href="#/prompts">${esc(p.titre)}</a></li>`));
    out.innerHTML = html || '<p class="muted">Aucun résultat. Essaie un mot plus court.</p>';
  }

  views.reglages = () => sub("Réglages", `<label class="f">Thème<select data-act="theme"><option value="auto" ${S.theme === "auto" ? "selected" : ""}>Automatique</option><option value="light" ${S.theme === "light" ? "selected" : ""}>Clair</option><option value="dark" ${S.theme === "dark" ? "selected" : ""}>Sombre</option></select></label>
    <h2 style="margin-top:32px;font-size:22px">Tes données</h2><p class="muted" style="margin-top:8px">Tout est stocké dans ce navigateur. Exporte un fichier pour ne rien perdre ou pour changer d'appareil.</p>
    <div class="actions"><button class="btn btn-line" data-act="export">Exporter</button><label class="btn btn-line" style="cursor:pointer">Importer<input type="file" accept="application/json" data-act="import" class="sr"></label></div>
    <div class="actions"><button class="btn btn-quiet" data-act="reset" style="color:var(--danger)">Tout effacer</button></div>`);

  views.notfound = () => `<div class="view"><div class="empty">${svg("map")}<p>Cette page n'existe pas.</p><a class="btn btn-primary" href="#/">Retour à l'accueil</a></div></div>`;

  /* ---------- Routeur ---------- */
  const TAB = { "": "home", carte: "carte", lecon: "carte", prompts: "prompts", glossaire: "glossaire" };
  function route() {
    const [path, qs] = (location.hash.slice(2) || "").split("?"); const [name, arg] = path.split("/"); const q = new URLSearchParams(qs || "");
    const v = name === "" ? "home" : views[name] ? name : "notfound";
    if (name !== "lecon") LS = null;
    main.innerHTML = views[v](arg, q);
    const tab = TAB[name] || "plus";
    document.querySelectorAll("nav.tabs a").forEach((a) => (a.getAttribute("data-tab") === tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    window.scrollTo(0, 0); main.focus({ preventScroll: true });
    if (v === "bac") $("#sand").addEventListener("input", sandUpdate);
    if (v === "tokens") { $("#tk").addEventListener("input", tokUpdate); tokUpdate(); }
    if (v === "recherche") { $("#sq").addEventListener("input", searchUpdate); searchUpdate(); }
  }
  function redraw() { const y = window.scrollY; const [path, qs] = (location.hash.slice(2) || "").split("?"); const [name, arg] = path.split("/"); main.innerHTML = views[name === "" ? "home" : name](arg, new URLSearchParams(qs || "")); window.scrollTo(0, y); }

  /* ---------- Actions ---------- */
  function applyTheme() { document.documentElement.dataset.theme = S.theme === "auto" ? "" : S.theme; if (S.theme === "auto") document.documentElement.removeAttribute("data-theme"); }
  function finishLesson() {
    const L = lessonById(LS.id); const before = badges().filter((b) => b.ok).length; const t = today();
    if (!S.done[L.id]) { S.done[L.id] = { at: t, last: t, reviews: 0 }; toast("Gare validée : " + SHORT[L.id]); celebrate(getComputedStyle(document.documentElement).getPropertyValue("--" + L.mod.ligne) || "#0f8b84"); }
    else { const d = S.done[L.id]; if (daysBetween(d.last, t) >= INTERVALS[Math.min(d.reviews, 4)]) { d.reviews++; d.last = t; toast("Révision enregistrée"); } }
    touch(); const after = badges().filter((b) => b.ok).length; if (after > before) setTimeout(() => toast("Nouveau badge débloqué"), 1800);
    location.hash = "#/carte";
  }
  document.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]"); if (go) { location.hash = go.dataset.go; return; }
    const el = e.target.closest("[data-act]"); if (!el) return; const a = el.dataset.act;
    const L = LS ? lessonById(LS.id) : null;
    if (a === "goal") { const g = D.objectifs.find((x) => x.id === el.dataset.id); if (g.bientot) toast(g.bientot + ". On commence par les prompts."); location.hash = "#/lecon/" + g.lecon; }
    else if (a === "step") { LS.step += Number(el.dataset.d); redraw(); window.scrollTo(0, 0); }
    else if (a === "back") { if (LS && LS.step > 0) { LS.step--; redraw(); window.scrollTo(0, 0); } else location.hash = "#/carte"; }
    else if (a === "back-plus") location.hash = "#/plus";
    else if (a === "opt") { LS.ans[el.dataset.q] = Number(el.dataset.o); redraw(); }
    else if (a === "finish") finishLesson();
    else if (a === "copy-ex") copy(L.exercice.prompt);
    else if (a === "save-ex") { if (!S.prompts.some((p) => p.texte === L.exercice.prompt)) { S.prompts.push({ id: uid(), titre: "Leçon " + L.id + " : " + L.titre, texte: L.exercice.prompt, note: 0 }); touch(); toast("Ajouté à tes prompts"); } else toast("Déjà dans tes prompts"); }
    else if (a === "copy-p") copy(S.prompts.find((p) => p.id === el.dataset.id).texte);
    else if (a === "del-p") { if (confirm("Supprimer ce prompt ?")) { S.prompts = S.prompts.filter((p) => p.id !== el.dataset.id); save(); redraw(); } }
    else if (a === "rate") { const p = S.prompts.find((x) => x.id === el.dataset.id); const n = Number(el.dataset.n); p.note = p.note === n ? 0 : n; save(); redraw(); }
    else if (a === "del-j") { if (confirm("Supprimer cette note ?")) { S.journal = S.journal.filter((j) => j.id !== el.dataset.id); save(); redraw(); } }
    else if (a === "cl-reset") { S.check = {}; save(); redraw(); }
    else if (a === "gen-copy") copy(genBuild());
    else if (a === "gen-save") { const t = genBuild(); if (!t) return; const obj = $("#gen-objectif").value.trim(); S.prompts.push({ id: uid(), titre: obj ? obj.slice(0, 50) : "Prompt généré", texte: t, note: 0 }); touch(); toast("Ajouté à tes prompts"); }
    else if (a === "pcopy") copy(D.projets.find((p) => p.id === el.dataset.p).etapes[Number(el.dataset.i)].p);
    else if (a === "card-show") { CS.shown = true; redraw(); }
    else if (a === "card-know" || a === "card-again") {
      const id = el.dataset.id; const box = S.cards[id] ? S.cards[id].box : 0; const nb = a === "card-know" ? Math.min(box + 1, INTERVALS.length - 1) : 0;
      S.cards[id] = { box: nb, due: addDays(today(), a === "card-know" ? INTERVALS[nb] : 1) }; touch(); CS.shown = false; redraw();
    }
    else if (a === "export") exportData();
    else if (a === "reset") { if (confirm("Effacer toute ta progression, tes prompts et ton carnet ? Cette action est définitive.")) { S = blank(); save(); applyTheme(); toast("Données effacées"); location.hash = "#/"; } }
  });
  document.addEventListener("change", (e) => {
    const el = e.target.closest("[data-act]"); if (!el) return; const a = el.dataset.act;
    if (a === "crit") { const id = LS.id; S.exo[id] = S.exo[id] || []; S.exo[id][el.dataset.i] = el.checked; touch(); }
    else if (a === "cl") { S.check[el.dataset.i] = el.checked; save(); }
    else if (a === "pstep") { const id = el.dataset.p; S.proj[id] = S.proj[id] || []; S.proj[id][el.dataset.i] = el.checked; touch(); redraw(); }
    else if (a === "defi") { S.defi[weekKey()] = el.checked; if (el.checked) { touch(); toast("Défi relevé"); } else save(); }
    else if (a === "theme") { S.theme = el.value; save(); applyTheme(); }
    else if (a === "import") importData(el.files[0]);
  });
  document.addEventListener("input", (e) => { if (e.target.hasAttribute && e.target.hasAttribute("data-gen")) genUpdate(); });
  document.addEventListener("change", (e) => { if (e.target.id === "gen-ask") genUpdate(); });
  document.addEventListener("input", (e) => { if (e.target.dataset.act === "pfilter") { promptFilter = e.target.value; const pos = e.target.selectionStart; redraw(); const f = $('[data-act="pfilter"]'); if (f) { f.focus(); f.setSelectionRange(pos, pos); } } });
  document.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-form]"); if (!f) return; e.preventDefault(); const d = new FormData(f); const titre = String(d.get("titre")).trim(); const texte = String(d.get("texte")).trim();
    if (!titre || !texte) { toast("Remplis le titre et le texte."); return; }
    if (f.dataset.form === "prompt") { S.prompts.push({ id: uid(), titre, texte, note: 0 }); toast("Prompt enregistré"); }
    else { S.journal.push({ id: uid(), titre, texte, date: new Date().toLocaleDateString("fr-FR") }); toast("Note enregistrée"); }
    touch(); redraw();
  });
  document.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("[data-go]:not(button)")) { e.preventDefault(); location.hash = e.target.dataset.go; } });

  function exportData() {
    const blob = new Blob([JSON.stringify({ app: "pilote", version: 1, data: S }, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "pilote-sauvegarde-" + today() + ".json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); toast("Sauvegarde téléchargée");
  }
  function importData(file) {
    if (!file) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const j = JSON.parse(r.result);
        if (!["pilote", "maitre-claude"].includes(j.app) || typeof j.data !== "object" || j.data === null) throw new Error("format");
        if (!confirm("Remplacer tes données actuelles par celles de ce fichier ?")) return;
        S = Object.assign(blank(), j.data); save(); applyTheme(); toast("Données importées"); location.hash = "#/";
      } catch (err) { toast("Fichier non reconnu : choisis une sauvegarde Pilote."); }
    };
    r.onerror = () => toast("Lecture du fichier impossible.");
    r.readAsText(file);
  }

  /* ---------- Démarrage ---------- */
  applyTheme();
  window.addEventListener("hashchange", route);
  route();
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
