/* ============================================================
   IC Portal — Live Projects access gate
   ------------------------------------------------------------
   Shows a sign-in gate to @iimrohtak.ac.in Google accounts.
   This is only a browser-side display gate, not access control:
   page code and any public Google Sheet data can still be fetched
   without signing in. Keep confidential data off GitHub Pages and
   public sheets; real restrictions need an authenticated backend
   with server-side authorization or Firebase Security Rules.
   The Firebase web API key below is public client configuration,
   not a password or server secret.
   No other page on the site loads this file, so nothing else
   is affected.
   ============================================================ */

const IC_GATE_FIREBASE_CONFIG = {
  apiKey: "AIzaSyCweC67c-_iEnB6Fjf21jdxrG-ReV2TFTU",
  authDomain: "live-projects-login.firebaseapp.com",
  projectId: "live-projects-login",
};

const IC_GATE_ALLOWED_DOMAIN = "iimrohtak.ac.in";

(function () {
  firebase.initializeApp(IC_GATE_FIREBASE_CONFIG);
  const auth = firebase.auth();
  const provider = new firebase.auth.GoogleAuthProvider();
  provider.setCustomParameters({ hd: IC_GATE_ALLOWED_DOMAIN });

  const gate = document.getElementById("ic-gate");
  const btn = document.getElementById("ic-gate-signin");
  const status = document.getElementById("ic-gate-status");

  function setStatus(msg, isDenied) {
    status.textContent = msg || "";
    status.classList.toggle("is-denied", !!isDenied);
  }

  btn.addEventListener("click", () => {
    setStatus("Opening Google sign-in…", false);
    auth.signInWithPopup(provider).catch((err) => {
      setStatus("Sign-in failed: " + err.message, true);
    });
  });

  auth.onAuthStateChanged((user) => {
    if (!user) {
      gate.classList.remove("is-hidden");
      return;
    }
    const email = user.email || "";
    const domain = email.split("@")[1];

    if (domain === IC_GATE_ALLOWED_DOMAIN) {
      gate.classList.add("is-hidden");
    } else {
      auth.signOut();
      setStatus(
        email + " is not an @" + IC_GATE_ALLOWED_DOMAIN + " account. Access denied.",
        true
      );
    }
  });
})();
