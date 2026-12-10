/* =========================================================
   Searchable picker (used for Brand and Model)
   - Every item shows in BOTH languages (current one first).
     If both names are the same (e.g. "CX-5") it shows once.
   - Search matches English or Arabic
   - Desktop: dropdown under the field. Phone (<= 640px): bottom sheet
   - Keyboard: ArrowUp/Down, Enter to pick, Esc to close
   - No match: the customer can use what they typed

   Usage:
     const p = DK.createPicker(rootEl, {
       idPrefix: "brand",                 // unique per picker
       labelId: "brand-label",            // id of the visible label
       getItems: () => [{ id, ar, en }],  // read on every open/refresh
       sort: true,                        // A to Z in the current language
       popular: ["toyota", ...],          // optional quick chips
       extraItem: { id, ar, en },         // optional, always last (e.g. "Other model")
       text: { placeholder: () => "...", title, searchPh, noMatch, useTyped }, // i18n keys
       onSelect: (id, typedText) => {}
     });
     p.setValue(id, typed); p.setDisabled(bool); p.refresh(); p.focus();
   ========================================================= */
window.DK = window.DK || {};

DK.createPicker = function (root, opts) {
  const { i18n } = DK;
  const t = i18n.t;
  const P = opts.idPrefix;
  const ICON_CHEVRON = '<svg class="select-wrap__chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const ICON_CHECK = '<svg class="picker__check" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';

  // ---------- Build the markup ----------
  root.classList.add("picker");
  root.innerHTML = `
    <button type="button" class="select picker__trigger is-empty" id="${P}" aria-haspopup="dialog" aria-expanded="false" aria-controls="${P}-panel" aria-labelledby="${opts.labelId} ${P}-value">
      <span class="picker__value" id="${P}-value"></span>${ICON_CHEVRON}
    </button>
    <div class="picker__backdrop" hidden></div>
    <div class="picker__panel" id="${P}-panel" role="dialog" aria-labelledby="${opts.labelId}" tabindex="-1" hidden>
      <div class="picker__head">
        <span class="picker__title"></span>
        <button type="button" class="picker__close"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      </div>
      <div class="picker__search">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input class="picker__input" type="search" role="combobox" aria-expanded="true" aria-controls="${P}-list" aria-autocomplete="list" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="40" enterkeyhint="search">
      </div>
      <div class="picker__body">
        <div class="picker__popular" hidden>
          <span class="picker__section picker__popular-label"></span>
          <div class="picker__chips"></div>
        </div>
        <span class="picker__section picker__all" hidden></span>
        <ul class="picker__list" id="${P}-list" role="listbox" aria-labelledby="${opts.labelId}"></ul>
        <div class="picker__empty" hidden>
          <p class="picker__empty-text"></p>
          <button type="button" class="btn btn--ghost picker__custom"></button>
        </div>
      </div>
    </div>`;

  const q = (sel) => root.querySelector(sel);
  const trigger = q(".picker__trigger");
  const valueEl = q(".picker__value");
  const panel = q(".picker__panel");
  const backdrop = q(".picker__backdrop");
  const input = q(".picker__input");
  const list = q(".picker__list");
  const chipsWrap = q(".picker__popular");
  const chips = q(".picker__chips");
  const allLabel = q(".picker__all");
  const empty = q(".picker__empty");
  const emptyText = q(".picker__empty-text");
  const customBtn = q(".picker__custom");
  const closeBtn = q(".picker__close");
  const title = q(".picker__title");

  let selectedId = "";
  let typed = "";
  let visible = [];
  let active = -1;

  const isSheet = () => window.matchMedia("(max-width: 640px)").matches;
  const isTouch = () => window.matchMedia("(pointer: coarse)").matches;

  /** Forgiving search: lowercase, no accents/diacritics, one Arabic alef, no spaces/dashes */
  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[ً-ٰٟـ]/g, "")
      .replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
      .replace(/[\s\-_/().]+/g, "");
  }

  const primary = (it) => (i18n.lang === "ar" ? it.ar : it.en);
  const secondary = (it) => {
    const s = i18n.lang === "ar" ? it.en : it.ar;
    return s && s !== primary(it) ? s : "";
  };
  const otherLang = () => (i18n.lang === "ar" ? "en" : "ar");

  function items() {
    let arr = opts.getItems().map((it) => Object.assign({ _en: norm(it.en), _ar: norm(it.ar) }, it));
    if (opts.sort) arr.sort((a, b) => primary(a).localeCompare(primary(b), i18n.lang));
    return arr;
  }
  const findItem = (id) => {
    if (opts.extraItem && opts.extraItem.id === id) return opts.extraItem;
    return opts.getItems().find((x) => x.id === id);
  };

  function filter(query) {
    const all = items();
    const nq = norm(query);
    let out = all;
    if (nq) {
      const starts = [], contains = [];
      all.forEach((it) => {
        if (it._en.startsWith(nq) || it._ar.startsWith(nq)) starts.push(it);
        else if (it._en.includes(nq) || it._ar.includes(nq)) contains.push(it);
      });
      out = starts.concat(contains);
    }
    if (opts.extraItem && (!nq || out.length)) out = out.concat([opts.extraItem]);
    return out;
  }

  // ---------- Rendering ----------
  function setTexts() {
    title.textContent = t(opts.text.title);
    input.placeholder = t(opts.text.searchPh);
    input.setAttribute("aria-label", t(opts.text.searchPh));
    closeBtn.setAttribute("aria-label", t("close"));
    q(".picker__popular-label").textContent = t("popularBrands");
    allLabel.textContent = t(opts.text.allLabel || "allBrands");
  }

  function renderTrigger() {
    valueEl.replaceChildren();
    const it = selectedId === "__custom" ? null : findItem(selectedId);
    if (it || typed) {
      const p = document.createElement("span");
      p.className = "picker__value-main";
      p.textContent = it ? primary(it) : typed;
      valueEl.append(p);
      const alt = it ? secondary(it) : "";
      if (alt) {
        const s = document.createElement("span");
        s.className = "picker__value-alt";
        s.lang = otherLang();
        s.textContent = alt;
        valueEl.append(s);
      }
      trigger.classList.remove("is-empty");
    } else {
      valueEl.textContent = opts.text.placeholder();
      trigger.classList.add("is-empty");
    }
  }

  function renderChips() {
    const ids = opts.popular || [];
    chips.replaceChildren(...ids.map((id) => {
      const it = findItem(id);
      if (!it) return document.createComment("");
      const c = document.createElement("button");
      c.type = "button";
      c.className = "picker__chip";
      c.dataset.id = it.id;
      c.setAttribute("aria-pressed", String(it.id === selectedId));
      c.innerHTML = '<span></span><span class="picker__chip-alt"></span>';
      c.children[0].textContent = primary(it);
      c.children[1].textContent = secondary(it);
      return c;
    }));
  }

  function renderList() {
    const query = input.value.trim();
    visible = filter(query);
    if (active >= visible.length) active = visible.length - 1;

    chipsWrap.hidden = Boolean(query) || !(opts.popular && opts.popular.length);
    allLabel.hidden = chipsWrap.hidden || !visible.length;
    empty.hidden = visible.length > 0;
    if (!visible.length) {
      emptyText.textContent = t(opts.text.noMatch, { q: query });
      customBtn.textContent = t("useTyped", { q: query });
    }

    list.replaceChildren(...visible.map((it, i) => {
      const li = document.createElement("li");
      li.id = P + "-opt-" + i;
      li.className = "picker__option" + (i === active ? " is-active" : "") + (it === opts.extraItem ? " picker__option--extra" : "");
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", String(it.id === selectedId));
      li.dataset.id = it.id;
      li.innerHTML = '<span class="picker__opt-main"></span><span class="picker__opt-alt"></span>' + ICON_CHECK;
      li.children[0].textContent = primary(it);
      li.children[1].textContent = secondary(it);
      li.children[1].lang = otherLang();
      return li;
    }));

    if (active >= 0 && visible[active]) {
      input.setAttribute("aria-activedescendant", P + "-opt-" + active);
      list.children[active].scrollIntoView({ block: "nearest" });
    } else {
      input.removeAttribute("aria-activedescendant");
    }
  }

  // ---------- Open / close ----------
  function open() {
    if (!panel.hidden || trigger.disabled) return;
    input.value = "";
    active = -1;
    setTexts();
    renderChips();
    renderList();
    panel.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    if (isSheet()) {
      // Move the sheet to <body>: the glass card's backdrop-filter would
      // otherwise trap position:fixed inside the card.
      document.body.append(backdrop, panel);
      backdrop.hidden = false;
      document.body.classList.add("no-scroll");
    }
    // On touch devices don't pop the keyboard straight away: show the list first
    if (isTouch()) panel.focus(); else input.focus();
    const sel = list.querySelector('[aria-selected="true"]');
    if (sel) sel.scrollIntoView({ block: "center" });
  }

  function close(returnFocus = true) {
    if (panel.hidden) return;
    panel.hidden = true;
    backdrop.hidden = true;
    document.body.classList.remove("no-scroll");
    if (panel.parentNode !== root) root.append(backdrop, panel); // put it back
    trigger.setAttribute("aria-expanded", "false");
    if (returnFocus) trigger.focus();
  }

  function choose(id, text) {
    selectedId = id;
    typed = text || "";
    renderTrigger();
    close();
    opts.onSelect(id, typed);
  }

  // ---------- Events ----------
  trigger.addEventListener("click", () => (panel.hidden ? open() : close()));
  trigger.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); }
  });
  closeBtn.addEventListener("click", () => close());
  backdrop.addEventListener("click", () => close());

  input.addEventListener("input", () => { active = input.value.trim() ? 0 : -1; renderList(); });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); active = Math.min(active + 1, visible.length - 1); renderList(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); active = Math.max(active - 1, 0); renderList(); }
    else if (e.key === "Enter") {
      e.preventDefault(); // don't submit the form
      if (visible[active]) choose(visible[active].id);
      else if (!visible.length && input.value.trim()) choose("__custom", input.value.trim());
    }
  });
  panel.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); close(); } });

  list.addEventListener("click", (e) => { const li = e.target.closest("[data-id]"); if (li) choose(li.dataset.id); });
  chips.addEventListener("click", (e) => { const c = e.target.closest("[data-id]"); if (c) choose(c.dataset.id); });
  customBtn.addEventListener("click", () => choose("__custom", input.value.trim()));

  // Click outside closes the dropdown (desktop)
  document.addEventListener("pointerdown", (e) => {
    if (!panel.hidden && !root.contains(e.target) && !panel.contains(e.target) && e.target !== backdrop) close(false);
  });

  setTexts();
  renderTrigger();

  return {
    setValue(id, text) { selectedId = id; typed = text || ""; renderTrigger(); },
    setDisabled(on) { trigger.disabled = on; if (on) close(false); },
    refresh() { setTexts(); renderTrigger(); if (!panel.hidden) { renderChips(); renderList(); } },
    focus() { trigger.focus(); }
  };
};
