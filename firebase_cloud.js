// Firebase Auth (Google) + Cloud Firestore Sync for AZ Luyện Đề 10
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyB3MHIQl6Ys0mwV41KNY1hcrnkpEaGAqPg",
  authDomain: "az-luyen-de-10.firebaseapp.com",
  projectId: "az-luyen-de-10",
  storageBucket: "az-luyen-de-10.firebasestorage.app",
  messagingSenderId: "986515053650",
  appId: "1:986515053650:web:9fd132ca0b4bfa67d2d38b"
};

const FirebaseCloud = (() => {
  let app = null;
  let auth = null;
  let db = null;
  let ready = false;

  function init() {
    if (ready) return true;
    try {
      if (typeof firebase === "undefined" || !firebase.initializeApp) return false;
      app = firebase.apps && firebase.apps.length ? firebase.app() : firebase.initializeApp(FIREBASE_CONFIG);
      auth = firebase.auth();
      db = firebase.firestore();
      ready = true;
      return true;
    } catch (err) {
      console.warn("Firebase init skipped:", err);
      return false;
    }
  }

  async function signInWithGoogle() {
    if (!init()) throw new Error("Không tải được dịch vụ Google/Firebase. Kiểm tra kết nối mạng.");
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    try {
      const res = await auth.signInWithPopup(provider);
      return res.user;
    } catch (err) {
      // Fallback to redirect if popup is blocked (common on mobile browsers)
      if (err && (err.code === "auth/popup-blocked" || err.code === "auth/operation-not-supported-in-this-environment")) {
        await auth.signInWithRedirect(provider);
        return null;
      }
      throw err;
    }
  }

  async function signOut() {
    if (!init()) return;
    try {
      await auth.signOut();
    } catch (_) {}
  }

  function onAuthStateChanged(callback) {
    if (!init()) return () => {};
    return auth.onAuthStateChanged(callback);
  }

  async function loadUserData(uid) {
    if (!init() || !uid) return null;
    try {
      const doc = await db.collection("users").doc(uid).get();
      return doc.exists ? doc.data() : null;
    } catch (err) {
      console.warn("Firestore load failed:", err);
      return null;
    }
  }

  async function saveUserData(uid, payload) {
    if (!init() || !uid) return false;
    try {
      await db.collection("users").doc(uid).set(
        {
          ...payload,
          updatedAt: new Date().toISOString()
        },
        { merge: true }
      );
      return true;
    } catch (err) {
      console.warn("Firestore save failed:", err);
      return false;
    }
  }

  return {
    init,
    signInWithGoogle,
    signOut,
    onAuthStateChanged,
    loadUserData,
    saveUserData
  };
})();
