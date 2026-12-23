/* Leadership Academy: password for the two Apps (/app/ and /courses/).
   The password itself is not stored here, only a one-way code made from it (PBKDF2, SHA-256).
   To change the password use Change_Website_Password.html and replace this whole file.
   Links that come from the Moodle site open the Standards App without the password. */
(function () {
  var LOCK = {"salt": "3s6Yd/AEW4Ye5KpDcLdIGA==", "iter": 310000, "hash": "fPHZk8zzJC7NzkzoLxHCjplyPpjIvpwMzWqH8+5gegc="};
  var MOODLE = ['http://localhost', 'http://127.0.0.1'];   /* add the address of the real Moodle site here when it goes live */
  var KEY = 'wls-access', TAG = LOCK.hash.slice(0, 24);
  function get(s) { try { return window[s].getItem(KEY); } catch (e) { return null; } }
  function set(s, v) { try { window[s].setItem(KEY, v); } catch (e) {} }
  function del(s) { try { window[s].removeItem(KEY); } catch (e) {} }
  function b64(buf) { return btoa(String.fromCharCode.apply(null, new Uint8Array(buf))); }
  function raw(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }
  var A = window.WLS_ACCESS = {
    full: function () { return get('localStorage') === TAG || get('sessionStorage') === TAG; },
    ok: function (app) { return A.full() || (app === 'app' && get('sessionStorage') === 'moodle'); },
    check: async function (pw, remember) {
      var k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw.trim().normalize('NFC').toLowerCase()), 'PBKDF2', false, ['deriveBits']);
      var h = b64(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: raw(LOCK.salt), iterations: LOCK.iter }, k, 256));
      if (h !== LOCK.hash) return false;
      set(remember ? 'localStorage' : 'sessionStorage', TAG);
      if (!A.full()) A.once = true;
      return true;
    },
    forget: function () { del('localStorage'); del('sessionStorage'); }
  };
  if (/^\?(area|sa)=/.test(location.search) && !A.full()) {
    try { if (MOODLE.indexOf(new URL(document.referrer).origin) >= 0) set('sessionStorage', 'moodle'); } catch (e) {}
  }
  var m = /^\/(app|courses)\//.exec(location.pathname);
  if (m && location.protocol !== 'file:' && !A.ok(m[1])) {
    document.documentElement.style.display = 'none';
    location.replace('/login/?next=' + encodeURIComponent(location.pathname + location.search + location.hash));
  }
})();
