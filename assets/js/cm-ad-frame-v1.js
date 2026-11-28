/* This same-origin shell contains no vendor request until Marketing is granted. */
(() => {
  'use strict';
  return;
  const provider = {
    'banner-320': {id: 'd1ee0ffe21c637886bfe8efc32572e6b', width: 320, height: 50},
    'banner-468': {id: '336aa28e4c164e4758ab957aebbb1524', width: 468, height: 60},
    'box-300': {id: '55b96d02a3c1e223d77eb5a2ac3e48bb', width: 300, height: 250},
    'native': {id: '81e6446ad1091f193a3bcc8fbb538b94', native: true},
  }[document.body.dataset.cmAdPlacement];
  if (!provider || window.parent === window) return;
  const shellOrigin = new URL(location.href).origin;
  let active = false;
  window.addEventListener('message', event => {
    if (active || event.source !== window.parent || event.origin !== shellOrigin ||
        event.data !== 'curiomondo:marketing:granted:v1') return;
    active = true;
    const endpoint = 'https://bauval.org/' + (provider.native ? '21/' : '22/') + provider.id;
    // Display vendor scripts are generated for their existing same-origin shell.
    // A static parser-inserted script inside an isolated child document retains
    // compatibility with creatives that write iframe markup during parsing.
    const frame = document.createElement('iframe');
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.title = 'Pubblicità';
    frame.width = String(provider.width || 336);
    frame.height = String(provider.height || 280);
    frame.style.cssText = 'display:block;border:0;width:100%;height:' + frame.height + 'px';
    if (provider.native) {
      frame.srcdoc = '<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;overflow:hidden}</style></head><body><div id="container-' +
        provider.id + '"></div><script async data-cfasync="false" src="' + endpoint + '"><\/script></body></html>';
    } else {
      const options = {key: provider.id, format: "iframe", width: provider.width, height: provider.height, params: {}};
      frame.srcdoc = '<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;overflow:hidden;text-align:center}</style></head><body>' +
        '<script>atOptions=' + JSON.stringify(options) + ';<\/script><script src="' + endpoint + '"><\/script></body></html>';
    }
    document.body.append(frame);
  });
})();
