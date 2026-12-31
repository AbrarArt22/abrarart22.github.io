/* loads the saved wall first, then the page */
fetch('data.json?' + Date.now(), { cache: 'no-store' }).then(r => { if (!r.ok) throw r; return r.json(); }).then(d => {
  self.PORTFOLIO = d; const s = document.createElement('script'); s.src = 'site.js?' + (document.currentScript?.dataset.v || document.querySelector('script[data-v]').dataset.v); document.body.append(s);
}).catch(() => { document.querySelector('#view').innerHTML = '<div class="empty"><h2>This page didn\'t load</h2><p>Check your connection, then reload.</p></div>'; });
