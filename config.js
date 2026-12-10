/* =========================================================
   Site settings. Change these values, no other file needed.
   ========================================================= */
window.DK = window.DK || {};

DK.config = {
  hotline: "19465",            // 5 digit call center number
  defaultLang: "en",           // "ar" or "en"
  email: "info@example.com",   // [replace with your real email]
  whatsappNumber: "201018526970", // international format, no + or spaces

  social: {
    facebook: "https://www.facebook.com/DrKhaledAutoglass",
    instagram: "https://www.instagram.com/dr.khaledautoglass",
    tiktok: "https://www.tiktok.com/@drkhaledautoglass",
    youtube: "https://www.youtube.com/@drkhaledautoglass",
    whatsapp: "https://wa.me/201018526970"
  },

  // Firebase web app config (Firebase console > Project settings > Your apps).
  // Safe to be public. Leave null to use the fake submit while designing.
  firebase: {
    apiKey: "AIzaSyByuRURA_yjycGU4X7q0KUjZXXAfamzi2c",
    authDomain: "drkhaled-cdeb4.firebaseapp.com",
    projectId: "drkhaled-cdeb4",
    storageBucket: "drkhaled-cdeb4.firebasestorage.app",
    messagingSenderId: "261813088951",
    appId: "1:261813088951:web:9d12833214756bf6719332",
    measurementId: "G-W9QR2M0EP8"
  },

  // reCAPTCHA v3 site key for Firebase App Check (blocks bots and scripts).
  // Firebase console > App Check > Register your web app > reCAPTCHA v3.
  recaptchaSiteKey: null,

  // Google Maps key for the map on locations-2.html (Google Cloud > APIs & Services >
  // Credentials). Restrict it to your website (HTTP referrers: drkhaled.glass/*)
  // and to "Maps JavaScript API". Leave null and the map area shows a short note.
  googleMapsKey: null,

  // How many days ahead the customer can pick
  bookingDaysAhead: 7
};
