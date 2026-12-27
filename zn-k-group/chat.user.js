// ==UserScript==
// @name         K Group - Genesys Messenger demo (ZN)
// @version      2026.1227.0946
// @description  Shows the Genesys Cloud Messenger (AI agent) on the customer's website in this browser only, with a branded launcher, and hides the site's own chat widget. Built by the IST Demo Builder.
// @match        https://kgroup-eg.com/*
// @match        https://www.kgroup-eg.com/*
// @updateURL    
// @downloadURL  
// @run-at       document-start
// @grant        none
// ==/UserScript==
(function () {
  var C = {"avatar": "https://api-cdn.mypurecloud.ie/uploads/v1/publicassets/images/eca30c9c-b4da-4a95-a231-5bd200e31079/8d8f711e-4c9e-4a76-97b4-f6f6ed5869c4.avatar.svg", "color": "#8f7243", "navy": "#202840", "agent": "Nour", "agent_local": "نور", "status": "K Group AI assistant · online now", "hello": "Hi! I'm Nour 👋 Ask me about manufacturing, distribution and 3PL at K Group.", "hello_local": "أهلاً بك في مجموعة كيه، أنا نور مساعدتك الافتراضية. اسألني عن التصنيع والتوزيع واللوجستيات.", "rtl": true, "go": "تحدث مع نور · Chat with Nour", "chips": [{"label": "🏭 نماذج التصنيع", "msg": "ما نماذج التصنيع التي تقدمها مجموعة كيه؟"}, {"label": "🚚 نماذج التوزيع", "msg": "ما نماذج التوزيع والامتياز التجاري المتاحة؟"}, {"label": "📦 التخزين و3PL", "msg": "ما خدمات اللوجستيات والتخزين التي تقدمونها؟"}, {"label": "🎧 التحدث مع موظف", "msg": "أريد التحدث مع موظف"}], "hide": ["#kgroup-no-existing-chat"], "deployment": "4e03199a-f31e-41c0-9cc6-145ef2335416", "quiet_path": "/our-services|/ar/our-services", "offer_tag": "🏭 الخدمات · Services", "font": "Cairo"};
  var css = (C.hide || []).concat(['iframe[src*="sprinklr" i]', '[id^="spr-"]', '[id*="sprinklr" i]']).join(',') + '{display:none!important;visibility:hidden!important}' +
    '.genesys-mxg-container-frame,.genesys-mxg-launcher-frame{left:auto!important;right:20px!important}' +
    '.genesys-mxg-launcher-frame{display:none!important}' +
    'html:not(.ist-mxg-open) .genesys-mxg-container-frame{visibility:hidden!important;pointer-events:none!important}';
  function addCss() { if (document.getElementById('ist-hide')) return; var s = document.createElement('style'); s.id = 'ist-hide'; s.textContent = css; (document.head || document.documentElement).appendChild(s); }
  addCss(); new MutationObserver(addCss).observe(document.documentElement, { childList: true });

  function bootGenesys() {
    if (window._genesysJs) return;
    (function (g, e, n, es, ys) { g['_genesysJs'] = e; g[e] = g[e] || function () { (g[e].q = g[e].q || []).push(arguments); }; g[e].t = 1 * new Date(); g[e].c = es;
      ys = document.createElement('script'); ys.async = 1; ys.src = n; ys.charset = 'utf-8'; document.head.appendChild(ys);
    })(window, 'Genesys', 'https://apps.mypurecloud.ie/genesys-bootstrap/genesys.min.js', { environment: 'prod-euw1', deploymentId: C.deployment });
  }
  function E(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function ui() {
    var host = document.createElement('div'); host.id = 'ist-agent'; host.style.cssText = 'position:fixed;right:24px;bottom:24px;z-index:2147483000'; document.body.appendChild(host);
    var r = host.attachShadow({ mode: 'open' }), R = C.color, N = C.navy;
    var chips = (C.chips || []).map(function (c) { return '<button class="chip" data-m="' + E(c.msg) + '">' + E(c.label) + '</button>'; }).join('');
    r.innerHTML = '<style>@import url("https://fonts.googleapis.com/css2?family=' + encodeURIComponent(C.font || 'Cairo') + ':wght@400;600;700&display=swap");*{box-sizing:border-box;font-family:"' + (C.font || 'Cairo') + '",system-ui,sans-serif}' +
      '.btn{width:68px;height:68px;border-radius:50%;border:0;padding:0;cursor:pointer;position:relative;background:none;display:block;margin-left:auto}.btn img{width:68px;height:68px;border-radius:50%;box-shadow:0 10px 30px rgba(0,0,0,.3);transition:transform .25s}.btn:hover img{transform:scale(1.07)}' +
      '.ring{position:absolute;inset:-6px;border-radius:50%;border:3px solid ' + R + ';animation:p 2.2s ease-out infinite}@keyframes p{0%{transform:scale(.9);opacity:.9}100%{transform:scale(1.35);opacity:0}}' +
      '.dot{position:absolute;right:2px;bottom:4px;width:16px;height:16px;border-radius:50%;background:#22c55e;border:3px solid #fff}' +
      '.card{width:340px;margin-bottom:14px;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 24px 60px rgba(16,20,40,.28);transform-origin:bottom right;animation:in .45s cubic-bezier(.2,.9,.3,1.2)}@keyframes in{from{opacity:0;transform:translateY(16px) scale(.92)}to{opacity:1;transform:none}}' +
      '.hd{background:linear-gradient(135deg,' + N + ' 0%,' + N + ' 60%,' + R + ' 140%);padding:18px;display:flex;gap:12px;align-items:center;color:#fff;position:relative}.hd img{width:54px;height:54px;border-radius:50%;border:2px solid rgba(255,255,255,.7)}' +
      '.hd b{display:block;font-size:17px}.hd small{opacity:.85;font-size:12.5px;display:flex;align-items:center;gap:6px}.hd small i{width:8px;height:8px;border-radius:50%;background:#4ade80;display:inline-block}' +
      '.x{position:absolute;top:10px;right:12px;background:rgba(255,255,255,.15);border:0;color:#fff;width:26px;height:26px;border-radius:50%;cursor:pointer;font-size:15px}.bd{padding:16px 18px 18px}' +
      '.msg{background:#F4F5F9;border-radius:4px 16px 16px 16px;padding:11px 14px;font-size:14.5px;color:#1c2133;line-height:1.55}.loc{direction:' + (C.rtl ? 'rtl;text-align:right' : 'ltr') + ';margin-top:6px;color:#4b5270;font-size:14px}' +
      '.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.chip{border:1.5px solid #e3e5ee;background:#fff;border-radius:99px;padding:7px 13px;font-size:13.5px;cursor:pointer;color:' + N + ';font-weight:600;transition:all .15s}.chip:hover{border-color:' + R + ';color:' + R + ';transform:translateY(-1px)}' +
      '.go{margin-top:14px;width:100%;border:0;border-radius:14px;padding:12px;background:' + R + ';color:#fff;font-size:15px;font-weight:700;cursor:pointer}.ft{font-size:11px;color:#9aa0b4;text-align:center;margin-top:10px}.hide{display:none}.tag{display:inline-block;background:' + R + ';color:#fff;border-radius:99px;padding:2px 10px;font-size:12px;font-weight:700;margin-bottom:6px}</style>' +
      '<div class="card hide" id="card"><div class="hd"><img src="' + E(C.avatar) + '" alt=""><div><b>' + E(C.agent) + (C.agent_local ? ' · ' + E(C.agent_local) : '') + '</b><small><i></i>' + E(C.status) + '</small></div><button class="x" id="x" aria-label="Close">✕</button></div>' +
      '<div class="bd"><div class="msg" id="msg">' + E(C.hello) + (C.hello_local ? '<div class="loc">' + E(C.hello_local) + '</div>' : '') + '</div><div class="chips">' + chips + '</div>' +
      '<button class="go" id="go">' + E(C.go) + '</button><div class="ft">Powered by Genesys Cloud</div></div></div>' +
      '<button class="btn" id="btn" aria-label="Chat"><span class="ring"></span><img src="' + E(C.avatar) + '" alt=""><span class="dot"></span></button>';
    var card = r.getElementById('card'), shown = false;
    function show(v) { shown = v; card.classList.toggle('hide', !v); }
    function open(text) {
      show(false); host.style.display = 'none'; document.documentElement.classList.add('ist-mxg-open');
      Genesys('command', 'Messenger.open', {}, function () {}, function () {});
      if (text) {
        var sent = false, send = function () { if (sent) return; sent = true; Genesys('command', 'MessagingService.sendMessage', { message: text }, function () {}, function () {}); };
        // send the customer's choice right after the AI agent's greeting, so it answers that choice
        Genesys('subscribe', 'MessagingService.messagesReceived', function (e) {
          var d = (e && e.data) || e || {}, ms = d.messages || (d.message ? [d.message] : []);
          for (var i = 0; i < ms.length; i++) { if (ms[i] && ms[i].direction === 'Outbound') { setTimeout(send, 900); return; } }
        });
        setTimeout(send, 12000);
      }
    }
    r.getElementById('btn').onclick = function () { show(!shown); };
    r.getElementById('x').onclick = function () { show(false); };
    r.getElementById('go').onclick = function () { open(''); };
    Array.prototype.forEach.call(r.querySelectorAll('.chip'), function (c) { c.onclick = function () { open(c.getAttribute('data-m')); }; });
    Genesys('subscribe', 'Messenger.ready', function () { Genesys('command', 'Launcher.hide', {}, function () {}, function () {}); });
    Genesys('subscribe', 'Launcher.visible', function () { Genesys('command', 'Launcher.hide', {}, function () {}, function () {}); });
    Genesys('subscribe', 'Messenger.opened', function () { document.documentElement.classList.add('ist-mxg-open'); host.style.display = 'none'; });
    Genesys('subscribe', 'Messenger.closed', function () { document.documentElement.classList.remove('ist-mxg-open'); host.style.display = 'block'; });
    // Predictive Engagement: Genesys qualifies the visitor (action map) -> the agent's own card shows the invite text, branded.
    // (Without this, Genesys forces its own launcher back on with a generic English bubble.)
    Genesys('subscribe', 'Journey.qualifiedWebMessagingOffer', function (e) {
      var t = (((e || {}).data || {}).engageContent || {}).offerText || '';
      if (!t || host.style.display === 'none') return;
      var loc = '', main = t;
      if (C.rtl) { var m = t.match(/^([^A-Za-z]*?)\s*([A-Za-z].*)$/); if (m && m[1].trim()) { loc = m[1].trim(); main = m[2].trim(); } }
      r.getElementById('msg').innerHTML = (C.offer_tag ? '<span class="tag">' + E(C.offer_tag) + '</span><br>' : '') + E(main) + (loc ? '<div class="loc">' + E(loc) + '</div>' : '');
      card.style.animation = 'none'; void card.offsetWidth; card.style.animation = ''; show(true);
    });
    // gentle welcome card, except on the key page where the Genesys predictive invite gets the spotlight
    var path = location.pathname; try { path = decodeURIComponent(path); } catch (x) {}
    if (!C.quiet_path || !C.quiet_path.split('|').some(function (q) { return q && path.toLowerCase().indexOf(q.toLowerCase()) >= 0; })) setTimeout(function () { if (!shown && host.style.display !== 'none') show(true); }, 4000);
  }
  function start() { bootGenesys(); if (document.body) ui(); else document.addEventListener('DOMContentLoaded', ui); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
