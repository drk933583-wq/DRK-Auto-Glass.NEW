/* =========================================================
   Lead form wizard
   Step 1: brand, model, year
   Step 2: service, city, area
   Step 3: name, phone, day, time  -> submit -> success
   One `state` object is the source of truth. Every change
   updates state, then calls render() to sync the screen.
   ========================================================= */
(function () {
  const form = document.getElementById("lead-form");
  if (!form) return;

  const { data, i18n, api, config } = DK;
  const t = i18n.t;
  const TOTAL_STEPS = 3;
  const OTHER = "__other"; // value of the "Other model" option
  let startedAt = Date.now(); // when the form was opened (spam check)

  const state = {
    step: 0,
    brand: "", customBrand: "", model: "", modelOther: "", year: "",
    service: "", city: "", area: "",
    name: "", phone: "", day: "", time: "",
    phoneTouched: false,
    sending: false
  };

  // ---------- DOM refs ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const el = {
    card: $("#book"),
    steps: [...form.querySelectorAll("[data-step]")],
    count: $("#progress-count"),
    stepItems: [...document.querySelectorAll(".stepper__item")],
    year: $("#year"),
    modelOtherField: $("#model-other-field"), modelOther: $("#model-other"),
    modelPickerBox: $("#model-picker"), modelText: $("#model-text"),
    city: $("#city"), area: $("#area"),
    services: [...form.querySelectorAll("[data-service]")],
    name: $("#name"), phone: $("#phone"), phoneError: $("#phone-error"),
    day: $("#day"), time: $("#time"),
    back: $("#btn-back"), next: $("#btn-next"),
    nextLabel: $("#btn-next-label"), nextIcon: $("#btn-next-icon"), spinner: $("#btn-spinner"),
    formError: $("#form-error"),
    success: $("#success"),
    successBody: $("#success-body"), summary: $("#summary"), ref: $("#ref"),
    newReq: $("#btn-new")
  };

  // ---------- Helpers ----------
  // "__custom" = a brand the customer typed because it wasn't in our list
  const findBrand = () => state.brand === "__custom"
    ? { id: "__custom", en: state.customBrand, ar: state.customBrand, models: [] }
    : data.brands.find((b) => b.id === state.brand);
  const findCity = () => data.cities.find((c) => c.id === state.city);
  const serviceCities = () => data.cities.filter((c) => c.service);
  const findArea = () => {
    const city = findCity();
    if (!city) return null;
    for (const g of city.areaGroups) {
      const a = g.areas.find((x) => x.id === state.area);
      if (a) return a;
    }
    return null;
  };
  const findService = () => data.services.find((s) => s.id === state.service);
  const findSlot = () => data.slots.find((s) => s.id === state.time);

  /** Convert Arabic-Indic digits to 0-9 and keep digits only (max 11) */
  function normalizePhone(value) {
    return DK.util.normalizePhone(value);
  }

  /** Egyptian mobile: 010, 011, 012, 015 + 8 digits */
  const isValidPhone = (p) => /^01[0125]\d{8}$/.test(p);

  // ⁦ ... ⁩ keeps the number left-to-right inside Arabic sentences
  const formatPhone = (p) => "⁦" + p.slice(0, 3) + " " + p.slice(3, 7) + " " + p.slice(7) + "⁩";

  /** The model to save: picked from the list, or typed by the customer */
  const modelValue = () => (state.model === OTHER ? state.modelOther.trim() : state.model);

  function isStepValid(step) {
    if (step === 0) return Boolean(state.brand && modelValue() && state.year);
    if (step === 1) return Boolean(state.service && state.city && findArea());
    // Visit day + time are optional for now: only name and phone are needed
    if (step === 2) return state.name.trim().length >= 2 && isValidPhone(state.phone);
    return false;
  }

  function upcomingDays() {
    const locale = i18n.lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB";
    const today = new Date();
    const days = [];
    for (let i = 1; i <= config.bookingDaysAhead; i++) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      const id = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
      days.push({
        id,
        // Dropdown text, short enough for half the card on phones:
        // "بكره" / "Tomorrow", then "السبت 14 نوفمبر" / "Sat 14 Nov"
        label: i === 1 ? t("tomorrow")
          : d.toLocaleDateString(locale, { weekday: "short" }) + " " + d.toLocaleDateString(locale, { day: "numeric", month: "short" }),
        long: d.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" })
      });
    }
    return days;
  }

  function fillSelect(select, placeholder, items) {
    select.replaceChildren(new Option(placeholder, ""));
    items.forEach((item) => select.add(new Option(item.label, item.value)));
  }

  // ---------- Build language-dependent options ----------
  function buildOptions() {
    const brand = findBrand();
    modelPicker.setDisabled(!brand);
    modelPicker.refresh();

    const years = [];
    for (let y = data.yearTo; y >= data.yearFrom; y--) years.push({ value: String(y), label: String(y) });
    fillSelect(el.year, t("pickYear"), years);
    el.year.value = state.year;

    // Only cities we serve. With a single city, pick it for the customer.
    const cities = serviceCities();
    if (cities.length === 1 && !state.city) state.city = cities[0].id;
    fillSelect(el.city, t("pickCity"), cities.map((c) => ({ value: c.id, label: i18n.label(c) })));
    el.city.value = state.city;
    // Only one city we serve: show it as a fixed, read-only value
    const cityLocked = cities.length === 1;
    el.city.disabled = cityLocked;
    el.city.closest(".select-wrap").classList.toggle("is-readonly", cityLocked);
    document.getElementById("city-fixed").textContent = cityLocked ? i18n.label(cities[0]) : "";

    // Areas grouped by region (<optgroup>), so 47 areas are easy to scan
    const city = findCity();
    el.area.replaceChildren(new Option(city ? t("pickArea") : t("pickCityFirst"), ""));
    (city ? city.areaGroups : []).forEach((g) => {
      const og = document.createElement("optgroup");
      og.label = i18n.label(g);
      g.areas.forEach((a) => og.append(new Option(i18n.label(a), a.id)));
      el.area.append(og);
    });
    el.area.value = state.area;
    el.area.disabled = !city;

    // Visit day + time dropdowns
    // Last option: "Another day" when none of the listed days works (we agree on it in the call)
    fillSelect(el.day, t("pickDay"), [
      ...upcomingDays().map((d) => ({ value: d.id, label: d.label })),
      { value: "other", label: t("otherDay") }
    ]);
    el.day.value = state.day;
    fillSelect(el.time, t("pickTime"), data.slots.map((sl) => ({ value: sl.id, label: `${i18n.label(sl)} ${sl.hours.replace(/ /g, "")}` }))); // "Evening 4-8"
    el.time.value = state.time;
  }

  // ---------- Render: sync screen with state ----------
  function render() {
    const step = Math.min(state.step, TOTAL_STEPS - 1);

    el.steps.forEach((s, i) => { s.hidden = i !== step; });
    // Brand without a model list: the Model field itself becomes a text box
    const brandNow = findBrand();
    const typeModel = Boolean(brandNow && brandNow.models.length === 0);
    el.modelPickerBox.hidden = typeModel;
    el.modelText.hidden = !typeModel;
    el.modelOtherField.hidden = state.model !== OTHER || typeModel;
    // Screen readers only (the step title isn't shown on screen)
    el.count.textContent = t("stepOf", { a: step + 1, b: TOTAL_STEPS }) + ": " + t(`step${step + 1}Title`);
    el.stepItems.forEach((li, i) => {
      li.classList.toggle("is-current", i === step);
      li.classList.toggle("is-done", i < step);
      if (i === step) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });

    el.services.forEach((b) => b.setAttribute("aria-checked", String(b.dataset.service === state.service)));

    const phoneInvalid = state.phoneTouched && state.phone.length > 0 && !isValidPhone(state.phone);
    el.phone.setAttribute("aria-invalid", String(phoneInvalid));
    el.phoneError.hidden = !phoneInvalid;

    el.back.hidden = step === 0 || state.sending;
    // Not "disabled": a disabled button is skipped by Tab, so keyboard users
    // couldn't reach it. aria-disabled looks and reads as unavailable but stays
    // reachable; pressing it moves focus to the first field that still needs an answer.
    el.next.setAttribute("aria-disabled", String(!isStepValid(step) || state.sending));
    el.nextLabel.textContent = state.sending ? t("sending") : (step === TOTAL_STEPS - 1 ? t("submit") : t("next"));
    el.nextIcon.hidden = state.sending;
    el.spinner.hidden = !state.sending;
  }

  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = () => window.matchMedia("(hover: none), (pointer: coarse)").matches;
  const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";
  const DURATION = 320;

  /** Phones: if the card's top went above the header, bring it back so the step starts at the top */
  function keepCardInView() {
    const header = document.querySelector(".site-header");
    const offset = (header ? header.getBoundingClientRect().height : 0) + 12;
    const top = el.card.getBoundingClientRect().top;
    if (top < offset) {
      window.scrollTo({ top: window.scrollY + top - offset, behavior: reduceMotion() ? "auto" : "smooth" });
    }
  }

  /**
   * Change step:
   *  - the card's height animates from the old step to the new one (no jump)
   *  - the new step slides in sideways: forward comes from the reading
   *    direction (right in English, left in Arabic), Back the opposite way
   *  - phones: no auto-focus on a field (no surprise keyboard), and the
   *    card top is scrolled into view
   */
  function goTo(step) {
    const from = state.step;
    const startHeight = el.card.getBoundingClientRect().height;

    state.step = step;
    el.formError.hidden = true;
    render();
    const current = el.steps[step];

    if (!reduceMotion() && from !== step) {
      const endHeight = el.card.getBoundingClientRect().height;
      el.card.style.overflow = "hidden"; // keep the slide inside the card
      const anims = [];
      if (Math.abs(endHeight - startHeight) > 1) {
        anims.push(el.card.animate(
          [{ height: startHeight + "px" }, { height: endHeight + "px" }],
          { duration: DURATION, easing: EASE }
        ));
      }
      const rtl = document.documentElement.dir === "rtl";
      const dir = (step > from ? 1 : -1) * (rtl ? -1 : 1);
      anims.push(current.animate(
        [{ opacity: 0, transform: `translateX(${28 * dir}px)` }, { opacity: 1, transform: "none" }],
        { duration: DURATION, easing: EASE }
      ));
      Promise.all(anims.map((a) => a.finished)).catch(() => {}).then(() => { el.card.style.overflow = ""; });
    }

    if (isTouch()) {
      // Move focus to the step itself (for screen readers) without opening the keyboard
      current.setAttribute("tabindex", "-1");
      current.focus({ preventScroll: true });
      keepCardInView();
    } else {
      const first = current.querySelector("select:not(:disabled), input:not([hidden]), button");
      if (first) first.focus({ preventScroll: true });
    }
  }

  // ---------- Success ----------
  function showSuccess(ref) {
    const brand = findBrand();
    const slot = findSlot();
    const day = upcomingDays().find((d) => d.id === state.day);

    el.successBody.textContent = t("doneBody", { name: state.name.trim().split(/\s+/)[0], phone: formatPhone(state.phone) });
    const rows = [
      [t("sumCar"), `${i18n.label(brand)} ${modelValue()} ${state.year}`],
      [t("sumService"), i18n.label(findService())],
      [t("sumCity"), i18n.label(findArea()) + (i18n.lang === "ar" ? "، " : ", ") + i18n.label(findCity())],
    ];
    // Visit time row only when something was picked (both are optional)
    const when = [state.day ? (day ? day.long : t("otherDay")) : "", slot ? `${i18n.label(slot)} ${slot.hours}` : ""].filter(Boolean);
    if (when.length) rows.push([t("sumWhen"), when.join(" · ")]);
    el.summary.replaceChildren(...rows.map(([k, v]) => {
      const row = document.createElement("div");
      row.className = "summary__row";
      const dt = document.createElement("dt"); dt.textContent = k;
      const dd = document.createElement("dd"); dd.textContent = v;
      row.append(dt, dd);
      return row;
    }));
    el.ref.textContent = ref;

    form.hidden = true;
    el.success.hidden = false;
    el.success.focus();
  }

  function reset() {
    startedAt = Date.now();
    el.modelOther.value = "";
    el.modelText.value = "";
    brandPicker.setValue("");
    modelPicker.setValue("");
    Object.assign(state, { step: 0, brand: "", customBrand: "", model: "", modelOther: "", year: "", service: "", city: "", area: "", name: "", phone: "", day: "", time: "", phoneTouched: false, sending: false });
    el.name.value = "";
    el.phone.value = "";
    buildOptions();
    el.success.hidden = true;
    form.hidden = false;
    goTo(0);
  }

  async function submit() {
    state.sending = true;
    render();

    // Bots: pretend it worked, but send nothing (no lead, no WhatsApp cost)
    if (api.looksLikeBot(form, startedAt, 6000)) {
      await new Promise((r) => setTimeout(r, 1100));
      state.sending = false;
      showSuccess(api.fakeRef());
      return;
    }

    const brand = findBrand();
    const lead = {
      brand: brand.en,
      model: modelValue(),
      year: Number(state.year),
      service: state.service,
      city: findCity().en,
      area: findArea().en,
      name: state.name.trim(),
      phone: "+20" + state.phone.slice(1),
      preferredDay: state.day,
      preferredTime: state.time,
      language: i18n.lang
    };
    try {
      const { ref } = await api.submitLead(lead);
      state.sending = false;
      showSuccess(ref);
    } catch (err) {
      console.error(err);
      state.sending = false;
      el.formError.textContent = t("sendError", { hotline: config.hotline });
      el.formError.hidden = false;
      render();
    }
  }

  // ---------- Events ----------
  // Brand and Model use the same searchable picker (assets/js/picker.js)
  const brandPicker = DK.createPicker(document.getElementById("brand-picker"), {
    idPrefix: "brand",
    labelId: "brand-label",
    getItems: () => data.brands,
    sort: true,
    // No "Popular brands" chips: the list starts straight with all brands A-Z
    text: { placeholder: () => t("pickBrand"), title: "pickBrand", searchPh: "brandSearchPh", noMatch: "noBrand", allLabel: "allBrands" },
    onSelect: (id, typed) => onBrand(id, typed)
  });

  const modelPicker = DK.createPicker(document.getElementById("model-picker"), {
    idPrefix: "model",
    labelId: "model-label",
    // English model name is the id; Arabic comes from data.modelsAr (codes stay the same)
    getItems: () => {
      const brand = findBrand();
      return (brand ? brand.models : []).map((m) => ({ id: m, en: m, ar: data.modelsAr[m] || m }));
    },
    sort: false, // keep the order from the sheet (most common first)
    extraItem: { id: OTHER, ar: "موديل تاني", en: "Other model" },
    text: { placeholder: () => (findBrand() ? t("pickModel") : t("pickBrandFirst")), title: "pickModel", searchPh: "modelSearchPh", noMatch: "noModel" },
    onSelect: (id, typed) => {
      if (id === "__custom") {          // typed a model that isn't in the list
        state.model = OTHER;
        state.modelOther = typed;
        el.modelOther.value = typed;
        modelPicker.setValue(OTHER);
      } else {
        state.model = id;
      }
      render();
      if (state.model === OTHER && !state.modelOther) el.modelOther.focus();
    }
  });

  function onBrand(id, custom) {
    state.brand = id;
    state.customBrand = custom || "";
    const brand = findBrand();
    // No model list for this brand: the customer types the model in the Model field
    const noList = Boolean(brand && brand.models.length === 0);
    state.model = noList ? OTHER : "";
    state.modelOther = "";
    el.modelOther.value = "";
    el.modelText.value = "";
    modelPicker.setValue(state.model);
    buildOptions();
    render();
    if (noList) el.modelText.focus();
  }
  el.modelOther.addEventListener("input", () => { state.modelOther = el.modelOther.value; render(); });
  el.modelText.addEventListener("input", () => { state.modelOther = el.modelText.value; render(); });
  el.year.addEventListener("change", () => { state.year = el.year.value; render(); });
  el.city.addEventListener("change", () => {
    state.city = el.city.value;
    state.area = "";
    buildOptions();
    render();
  });
  el.area.addEventListener("change", () => { state.area = el.area.value; render(); });

  el.services.forEach((b) => b.addEventListener("click", () => { state.service = b.dataset.service; render(); }));

  el.day.addEventListener("change", () => { state.day = el.day.value; render(); });
  el.time.addEventListener("change", () => { state.time = el.time.value; render(); });

  // "input" for typing, "change" too: some browsers' autofill only fires "change"
  const syncName = () => { state.name = el.name.value; render(); };
  el.name.addEventListener("input", syncName);
  el.name.addEventListener("change", syncName);
  // Error waits: hidden while typing, checked when leaving the field
  // (only if something was typed) and when trying to send.
  const syncPhone = () => {
    state.phone = normalizePhone(el.phone.value); // also turns autofilled "+20 10…" into "010…"
    el.phone.value = state.phone;
    state.phoneTouched = false;
    render();
  };
  el.phone.addEventListener("input", syncPhone);
  el.phone.addEventListener("change", syncPhone);
  el.phone.addEventListener("blur", () => { state.phoneTouched = state.phone.length > 0; render(); });

  el.back.addEventListener("click", () => goTo(Math.max(0, state.step - 1)));

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Enter key or Next button
    if (state.sending) return;
    if (!isStepValid(state.step)) { focusFirstMissing(state.step); return; }
    if (state.step < TOTAL_STEPS - 1) goTo(state.step + 1);
    else submit();
  });

  /** Next/Send pressed too early: take the user to what's missing */
  function focusFirstMissing(step) {
    if (step === 0) {
      if (!state.brand) return brandPicker.focus();
      if (!modelValue()) {
        if (!el.modelText.hidden) return el.modelText.focus();
        if (state.model === OTHER) return el.modelOther.focus();
        return modelPicker.focus();
      }
      if (!state.year) return el.year.focus();
    }
    if (step === 1) {
      if (!state.service) return el.services[0].focus();
      if (!findArea()) return el.area.focus();
    }
    if (step === 2) {
      if (state.name.trim().length < 2) return el.name.focus();
      state.phoneTouched = true; // show the phone message
      render();
      el.phone.focus();
    }
  }

  el.newReq.addEventListener("click", reset);

  // Rebuild labels when language changes
  i18n.onChange(() => {
    brandPicker.refresh();
    modelPicker.refresh();
    buildOptions();
    render();
    if (!el.success.hidden) {
      // re-render the success texts in the new language
      showSuccess(el.ref.textContent);
    }
  });

  buildOptions();
  render();
})();
