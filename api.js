/* =========================================================
   Sending the lead.
   - If DK.config.firebase is set: saves it to Firestore ("leads").
     A Cloud Function then emails + WhatsApps the team.
   - If not set: fakes a network call (for design/testing).
   ========================================================= */
window.DK = window.DK || {};

DK.api = (function () {
  // Firebase "compat" SDK works with plain <script> tags (no build step)
  const SDK = "https://www.gstatic.com/firebasejs/10.14.1/";
  let dbPromise = null;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error("Failed to load " + src));
      document.head.appendChild(s);
    });
  }

  /** Load Firebase only when it's first needed, then reuse it */
  function getDb() {
    if (!dbPromise) {
      const siteKey = DK.config.recaptchaSiteKey;
      dbPromise = loadScript(SDK + "firebase-app-compat.js")
        .then(() => (siteKey ? loadScript(SDK + "firebase-app-check-compat.js") : null))
        .then(() => loadScript(SDK + "firebase-firestore-compat.js"))
        .then(() => {
          const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(DK.config.firebase);
          // App Check: proves requests come from this website, not a script.
          // Invisible reCAPTCHA v3, no puzzles for customers.
          if (siteKey) {
            firebase.appCheck().activate(new firebase.appCheck.ReCaptchaV3Provider(siteKey), true);
          }
          return app.firestore();
        });
      dbPromise.catch(() => { dbPromise = null; }); // allow retry
    }
    return dbPromise;
  }

  const makeRef = () => "DK-" + Math.floor(100000 + Math.random() * 900000);

  /** Save one document to a Firestore collection (or fake it) */
  async function save(collection, doc) {
    console.log("[" + collection + "]", doc);
    if (DK.config.firebase) {
      const db = await getDb();
      doc.createdAt = firebase.firestore.FieldValue.serverTimestamp();
      await db.collection(collection).add(doc);
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 1100)); // fake network delay
  }

  // Start loading Firebase in the background so submit feels instant
  if (DK.config.firebase) {
    const warm = () => getDb().catch(() => {});
    if ("requestIdleCallback" in window) requestIdleCallback(warm); else setTimeout(warm, 1500);
  }

  return {
    /**
     * Spam guard for both forms: true if the hidden "website" field was
     * filled (only bots do that) or the form was sent faster than a person could.
     */
    looksLikeBot(formEl, startedAt, minMs) {
      const trap = formEl.querySelector('[name="website"]');
      return Boolean(trap && trap.value) || Date.now() - startedAt < minMs;
    },

    /** A fake request number for bots, so they think it worked and move on */
    fakeRef: makeRef,

    /**
     * @param {object} lead  data collected by the form
     * @returns {Promise<{ ref: string }>}
     */
    async submitLead(lead) {
      const ref = makeRef();
      await save("leads", Object.assign({}, lead, { ref, status: "new" }));
      return { ref };
    },

    /**
     * Contact form message. The Cloud Function emails it to the team.
     * @param {{name, phone, email, message, language}} msg
     */
    async submitMessage(msg) {
      await save("messages", Object.assign({}, msg, { status: "new" }));
    }
  };
})();
