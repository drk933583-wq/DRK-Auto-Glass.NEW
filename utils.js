/* =========================================================
   Small helpers shared by the forms.
   ========================================================= */
window.DK = window.DK || {};

DK.util = {
  /**
   * Clean a typed or pasted mobile number into local form "01XXXXXXXXX".
   * - Arabic-Indic digits -> 0-9, spaces and symbols removed
   * - Country code is accepted: +20 1xx..., 0020 1xx..., 20 1xx... -> 01xx...
   * - 10 digits starting with 1 (the 0 forgotten) -> 01xx...
   */
  normalizePhone(value) {
    let d = String(value || "")
      .replace(/[٠-٩]/g, (c) => c.charCodeAt(0) - 0x0660)
      .replace(/[۰-۹]/g, (c) => c.charCodeAt(0) - 0x06F0)
      .replace(/\D/g, "");
    if (d.startsWith("0020")) d = d.slice(2);
    if (d.startsWith("20") && d.length >= 12) d = "0" + d.slice(2);
    else if (d.startsWith("1") && d.length === 10) d = "0" + d;
    // Local numbers are 11 digits; leave room while a country code is being typed
    return d.slice(0, d.startsWith("01") ? 11 : 14);
  },

  /** Egyptian mobile: 010, 011, 012, 015 + 8 digits */
  isValidPhone(p) { return /^01[0125]\d{8}$/.test(p); },

  /** "01012345678" -> "+201012345678" */
  toIntlPhone(p) { return "+20" + p.slice(1); },

  isValidEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e); },

  /** Random request number like DK-482913 */
  makeRef() { return "DK-" + Math.floor(100000 + Math.random() * 900000); }
};
