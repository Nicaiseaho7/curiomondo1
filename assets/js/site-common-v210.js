/* CurioMondo: shared preferences, native dialogs and explicit consent. */
(() => {
  'use strict';
  if (navigator.serviceWorker) {
    navigator.serviceWorker.getRegistrations().then((regs) => {
      regs.forEach((reg) => { reg.unregister(); });
    }).catch(() => {});
  }
  const read=(key,fallback)=>{try{const v=JSON.parse(localStorage.getItem(key));return v===null?fallback:v;}catch{return fallback;}};
  const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;}};
  const theme=()=>document.documentElement.classList.contains('cm-dark');
  function syncTheme(){let dark=false;try{dark=localStorage.getItem('cm_theme')==='dark';}catch{}document.documentElement.classList.toggle('cm-dark',dark);document.body.classList.toggle('dark',dark);document.querySelectorAll('[data-theme-toggle],.article-theme-toggle').forEach(b=>{b.setAttribute('aria-pressed',String(dark));b.setAttribute('aria-label',dark?'Attiva modalità chiara':'Attiva modalità scura');if(b.matches('.article-theme-toggle'))b.textContent=dark?'☀':'☾';});const lab=document.getElementById('themeLabelDrawer'),desc=document.getElementById('themeDescriptionDrawer');if(lab)lab.textContent=dark?'Modalità chiara':'Modalità scura';if(desc)desc.textContent=dark?'Attiva la modalità chiara':'Attiva la modalità scura';}
  function toggleTheme(){const dark=!theme();try{localStorage.setItem('cm_theme',dark?'dark':'light');}catch{}document.documentElement.classList.toggle('cm-dark',dark);document.body.classList.toggle('dark',dark);document.querySelectorAll('[data-theme-toggle],.article-theme-toggle').forEach(b=>{b.setAttribute('aria-pressed',String(dark));b.setAttribute('aria-label',dark?'Attiva modalità chiara':'Attiva modalità scura');if(b.matches('.article-theme-toggle'))b.textContent=dark?'☀':'☾';});const lab=document.getElementById('themeLabelDrawer'),desc=document.getElementById('themeDescriptionDrawer');if(lab)lab.textContent=dark?'Modalità chiara':'Modalità scura';if(desc)desc.textContent=dark?'Attiva la modalità chiara':'Attiva la modalità scura';}
  let toastTimer;
  function toast(message){let node=document.querySelector('.cm-inline-toast');if(!node){node=document.createElement('div');node.className='cm-inline-toast';node.setAttribute('role','status');document.body.append(node);}node.textContent=message;node.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.classList.remove('on'),2800);}
  function openDialog(node){if(!node||node.open)return;document.querySelectorAll('dialog[open]').forEach(d=>d.close());node.showModal();document.body.classList.add('cm-modal-open');}
  function closeDialog(node){if(node?.open)node.close();if(!document.querySelector('dialog[open]'))document.body.classList.remove('cm-modal-open');}
  window.CM={read,write,toast,openDialog,closeDialog,toggleTheme};window.toggleTheme=toggleTheme;
  document.querySelectorAll('dialog').forEach(d=>{d.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))document.body.classList.remove('cm-modal-open');});d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog(d);});});
  document.querySelectorAll('[data-theme-toggle],.article-theme-toggle').forEach(b=>b.addEventListener('click',toggleTheme));syncTheme();window.addEventListener('storage',syncTheme);
  const consent=document.getElementById('cm-consent'),KEY='cm_consent_v2',VERSION='2026-08-06',CATS=['preferences','analytics','marketing','external'];
  function validConsent(v){return !!v&&v.version===VERSION&&CATS.every(k=>typeof v[k]==='boolean');}
  function activate(v){for(const k of CATS)document.documentElement.dataset['consent'+k[0].toUpperCase()+k.slice(1)]=v[k]?'granted':'denied';document.querySelectorAll('script[type="text/plain"][data-cookiecategory]').forEach(s=>{if(!v[s.dataset.cookiecategory]||s.dataset.loaded)return;s.dataset.loaded='1';const n=document.createElement('script');for(const a of s.attributes)if(!['type','data-cookiecategory','data-loaded'].includes(a.name))n.setAttribute(a.name,a.value);if(!s.src)n.textContent=s.textContent;s.after(n);});}
  function openConsent(custom=false){if(!consent)return;const saved=read(KEY,null);for(const k of CATS){const input=document.getElementById('cmc-'+k);if(input)input.checked=!!saved?.[k];}consent.querySelector('.cmc-details')?.classList.toggle('open',custom);const close=consent.querySelector('.cmc-close');if(close)close.style.display=validConsent(saved)?'block':'none';openDialog(consent);}
  function saveConsent(v){const previous=read(KEY,null);v={necessary:true,...v,version:VERSION,updatedAt:new Date().toISOString()};write(KEY,v);closeDialog(consent);if(validConsent(previous)&&CATS.some(k=>previous[k]&&!v[k])){location.reload();return;}activate(v);}
  if(consent){const saved=read(KEY,null);if(validConsent(saved))activate(saved);else openConsent();consent.querySelector('[data-cm-accept]')?.addEventListener('click',()=>saveConsent(Object.fromEntries(CATS.map(k=>[k,true]))));consent.querySelector('[data-cm-reject]')?.addEventListener('click',()=>saveConsent(Object.fromEntries(CATS.map(k=>[k,false]))));consent.querySelector('[data-cm-custom]')?.addEventListener('click',()=>{consent.querySelector('.cmc-details')?.classList.add('open');});consent.querySelector('[data-cm-save]')?.addEventListener('click',()=>saveConsent(Object.fromEntries(CATS.map(k=>[k,!!document.getElementById('cmc-'+k)?.checked]))));consent.querySelector('.cmc-close')?.addEventListener('click',()=>closeDialog(consent));}
  document.querySelectorAll('.cm-cookie-manage,[data-cookie-settings]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openConsent(true);}));window.CurioConsent={open:()=>openConsent(true),get:()=>read(KEY,null)};
})();

/* The four same-origin ad shells stay inert until the site's CMP grants Marketing. */
(() => {
  'use strict';
  return;
  const root = document.documentElement;
  const slots = {
    '/ads/banner-320.html': [320, 50], '/ads/banner-468.html': [468, 60],
    '/ads/box-300.html': [300, 250], '/ads/native.html': [336, 280]
  };
  const mounted = new Map();
  const grant = 'curiomondo:marketing:granted:v1';
  const loadConsent = () => {
    try {
      const v = JSON.parse(localStorage.getItem('cm_consent_v2'));
      return Boolean(v && v.version === '2026-08-06' &&
        ['preferences','analytics','marketing','external'].every(k => typeof v[k] === 'boolean') && v.marketing);
    } catch { return false; }
  };
  const allowed = () => root.dataset.consentMarketing !== 'denied' && loadConsent();
  const widthObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(entries => {
    entries.forEach(({target}) => {
      const item = mounted.get(target);
      if (item) sync(target, item);
    });
  }) : null;
  const send = (frame, item) => {
    if (allowed() && frame.isConnected && item.armed && frame.contentWindow) frame.contentWindow.postMessage(grant, '*');
  };
  function sync(frame, item) {
    const ready = allowed() && (item.path === '/ads/native.html' || frame.clientWidth >= item.width);
    if (!ready) {
      if (item.armed || frame.hasAttribute('src')) {
        item.armed = false;
        frame.removeAttribute('src');
      }
      return;
    }
    if (!item.armed) {
      item.armed = true;
      // Always use the exact local wrapper from the allowlist.
      frame.setAttribute('src', item.path);
    }
    send(frame, item);
  }
  function register(frame) {
    if (mounted.has(frame)) { widthObserver?.observe(frame); sync(frame, mounted.get(frame)); return; }
    let url;
    try { url = new URL(frame.dataset.cmAdSrc || frame.getAttribute('src') || '', location.href); } catch { return; }
    if (url.origin !== location.origin || !Object.hasOwn(slots, url.pathname)) return;
    const [width, height] = slots[url.pathname];
    const item = {path: url.pathname, width, armed: false};
    mounted.set(frame, item);
    frame.dataset.cmAdSrc = url.pathname;
    // Remove an unsafe legacy same-origin + scripts combination before mounting.
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.setAttribute('loading','lazy');
    frame.setAttribute('width', String(width));
    frame.setAttribute('height', String(height));
    frame.style.maxWidth = '100%';
    frame.style.width = 'min(' + width + 'px,100%)';
    frame.style.height = height + 'px';
    const slot = frame.closest('[data-cm-ad], [data-cm-native-slot]');
    if (slot) slot.style.minHeight = height + 'px';
    frame.addEventListener('load', () => send(frame, item));
    widthObserver?.observe(frame);
    sync(frame, item);
  }
  function scan(node) {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.tagName === 'IFRAME') register(node);
    node.querySelectorAll('iframe').forEach(register);
  }
  scan(document.body);
  new MutationObserver(records => {
    for (const record of records) {
      record.addedNodes.forEach(scan);
      record.removedNodes.forEach(node => {
        if (node.nodeType !== Node.ELEMENT_NODE) return;
        const removed = node.tagName === 'IFRAME' ? [node] : node.querySelectorAll('iframe');
        for (const frame of removed) if (!frame.isConnected) {
          widthObserver?.unobserve(frame);
          // The same DOM slot may be reinserted; retain its single load listener.
        }
      });
    }
  }).observe(document.body, {childList:true, subtree:true});
  const syncAll = () => mounted.forEach((item, frame) => {
    if (frame.isConnected) sync(frame, item);
  });
  new MutationObserver(syncAll).observe(root, {attributes:true,attributeFilter:['data-consent-marketing']});
  window.addEventListener('storage', e => {
    if (e.key === 'cm_consent_v2' || e.key === null) syncAll();
  });
})();
