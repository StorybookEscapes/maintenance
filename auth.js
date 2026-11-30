// ── Auth Gate & Storage Client ──────────────────────────────
(function(){
  const API_BASE='https://storybook-webhook.vercel.app';

  // An older copy stored a Google ID token here. This origin is shared by
  // every Pages site on the account, so drop it before anything else runs.
  try{localStorage.removeItem('se_auth_token');sessionStorage.removeItem('se_auth_token');}catch(e){}

  // ── Vendor Day Sheet mode ──
  // URL: #v/{token} — skip auth, show vendor view only
  const _hash = window.location.hash;
  if (_hash.startsWith('#v/')) {
    const _vtoken = _hash.slice(3);
    if (_vtoken.length >= 6) {
      document.getElementById('login-screen').style.display = 'none';
      document.getElementById('app').style.display = 'none';
      document.getElementById('vendor-sheet').style.display = 'block';
      window._vendorToken = _vtoken;
      window._vendorMode = true;
      return; // Skip all auth — vendor.js endpoint handles access control
    }
  }

  // ── Project Vendor mode ──
  // URL: #pv/{token} — skip auth, show vendor-facing project sheet
  if (_hash.startsWith('#pv/')) {
    const _pvtoken = _hash.slice(4);
    if (_pvtoken.length >= 6) {
      document.getElementById('login-screen').style.display = 'none';
      document.getElementById('app').style.display = 'none';
      // Create container if index.html hasn't been updated yet
      let _pvSheet = document.getElementById('project-vendor-sheet');
      if (!_pvSheet) {
        _pvSheet = document.createElement('div');
        _pvSheet.id = 'project-vendor-sheet';
        _pvSheet.innerHTML = '<div id="pvs-root"></div>';
        document.body.appendChild(_pvSheet);
      }
      _pvSheet.style.display = 'block';
      window._projectVendorToken = _pvtoken;
      window._projectVendorMode = true;
      return;
    }
  }

  // ── Cleaner View mode ──
  // URL: #cv/{token} — skip auth, show read-only cleaning performance view
  if (_hash.startsWith('#cv/')) {
    const _cvtoken = _hash.slice(4);
    if (_cvtoken.length >= 6) {
      document.getElementById('login-screen').style.display = 'none';
      document.getElementById('app').style.display = 'none';
      document.getElementById('cleaner-view').style.display = 'block';
      window._cleanerViewToken = _cvtoken;
      window._cleanerViewMode = true;
      return; // Skip all auth — cleaner-view.js endpoint handles access control
    }
  }

  // Dev bypass: skip auth on non-production hosts
  if(window.location.hostname!=='storybookescapes.github.io'){
    document.getElementById('login-screen').style.display='none';
    document.getElementById('app').classList.add('authed');
    // Set up storage client that works without auth token for dev
    window.storage={
      get:async function(k){try{const r=await fetch(API_BASE+'/api/storage?key='+k);const j=await r.json();return j;}catch(e){return null;}},
      set:async function(k,v){try{await fetch(API_BASE+'/api/storage',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:k,value:v})});}catch(e){}}
    };
    return;
  }

  // Production Pages no longer signs administrators in. The password portal
  // on Vercel keeps the session in an HttpOnly cookie. The login screen in
  // legacy-google.html points staff there. Role links returned above.
})();
