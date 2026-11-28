/* Mantiene un solo Native Banner e lo mette sotto l’ultima data. */
(function () {
  "use strict";
  return;

  if (!/^\/(scioperi|concerti|scadenze)(\/|$)/.test(location.pathname)) return;

  var PATH = "/ads/native.html";
  var TOKEN = "curiomondo:marketing:granted:v1";

  function existingSlot() {
    var nodes = Array.from(document.querySelectorAll('[data-cm-ad="native"], [data-cm-native-slot]'));
    var slot = nodes.shift();
    nodes.forEach(function (extra) { extra.remove(); });
    return slot || null;
  }

  function createSlot() {
    var slot = document.createElement("aside");
    slot.className = "cm-safe-ad cm-native-banner-slot";
    slot.setAttribute("data-cm-ad", "native");
    slot.setAttribute("aria-label", "Pubblicità");
    return slot;
  }

  var slot = existingSlot() || createSlot();
  slot.setAttribute("data-cm-native-slot", "");
  slot.style.minHeight = "280px";
  var frame = slot.querySelector("iframe") || document.createElement("iframe");
  frame.className = "cm-banner-frame";
  frame.title = "Pubblicità";
  frame.loading = "lazy";
  frame.width = "336";
  frame.height = "280";
  frame.setAttribute("sandbox", "allow-scripts");
  frame.style.cssText = "display:block;border:0;margin:0 auto;width:min(336px,100%);height:280px;background:#fff";
  if (!slot.contains(frame)) slot.appendChild(frame);

  function allowed() {
    if (document.documentElement.dataset.consentMarketing === "denied") return false;
    try {
      var state = JSON.parse(localStorage.getItem("cm_consent_v2"));
      return Boolean(state && state.version === "2026-08-06" && state.marketing &&
        ["preferences","analytics","marketing","external"].every(function(k){return typeof state[k] === "boolean";}));
    } catch (_) { return false; }
  }

  function send() {
    if (allowed() && frame.contentWindow) frame.contentWindow.postMessage(TOKEN, "*");
  }
  frame.addEventListener("load", send);

  function arm() {
    if (!allowed()) {
      frame.removeAttribute("src");
      return;
    }
    if (frame.getAttribute("src") !== PATH) frame.setAttribute("src", PATH);
    send();
  }
  new MutationObserver(arm).observe(document.documentElement,
    {attributes:true,attributeFilter:["data-consent-marketing"]});
  window.addEventListener("storage", function(event) {
    if (event.key === "cm_consent_v2" || event.key === null) arm();
  });

  function candidates() {
    if (/^\/scioperi(\/|$)/.test(location.pathname)) {
      return Array.from(document.querySelectorAll("#nationalEvents > .event-card, #archiveEvents > .event-card"));
    }
    if (/^\/concerti(\/|$)/.test(location.pathname)) {
      return Array.from(document.querySelectorAll("#concertGroups .event-card, #archiveGroups .event-card"));
    }
    return Array.from(document.querySelectorAll("#deadlineGroups .deadline-card, #archiveGroups .deadline-card"));
  }

  var placing = false;
  function place() {
    if (placing) return;
    placing = true;
    var list = candidates();
    if (list.length) {
      var anchor = list[list.length - 1];
      if (slot.previousElementSibling !== anchor) {
        const group = anchor.parentElement;
        if (slot.isConnected && typeof group.moveBefore === "function") {
          // Preserve any already loaded sandbox through the editorial list update.
          group.moveBefore(slot, anchor.nextSibling);
        } else {
          anchor.after(slot);
        }
      }
      arm();
    } else {
      var footer = document.querySelector("footer.site-footer");
      var main = document.querySelector("main");
      if (!slot.isConnected) {
        if (footer) footer.before(slot);
        else if (main) main.appendChild(slot);
      }
      arm();
    }
    placing = false;
  }

  var roots = ["#nationalEvents", "#archiveEvents", "#concertGroups", "#archiveGroups", "#deadlineGroups"]
    .map(function (selector) { return document.querySelector(selector); })
    .filter(Boolean);
  var observer = new MutationObserver(function () { if (!placing) place(); });
  roots.forEach(function (root) { observer.observe(root, { childList: true, subtree: true }); });
  place();
  setTimeout(place, 500);
  setTimeout(place, 1600);
})();
