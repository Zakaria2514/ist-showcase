// ==UserScript==
// @name         MOHESR - Mariam AI assistant (Genesys demo, ZN)
// @namespace    ist-demo-studio
// @version      2.1
// @description  Mariam (Genesys Cloud AVA) on mohesr.gov.ae in this browser only: one chat window in Arabic and English that follows the customer's language by itself.
// @match        https://www.mohesr.gov.ae/*
// @match        https://mohesr.gov.ae/*
// @updateURL    https://zakaria2514.github.io/ist-showcase/zn-mohesr/chat.user.js
// @downloadURL  https://zakaria2514.github.io/ist-showcase/zn-mohesr/chat.user.js
// @run-at       document-start
// @grant        none
// @noframes
// ==/UserScript==
(function () {
  'use strict';
  if (window.top !== window) return;
  var DEP = 'd7a0ac08-8d8c-4386-a97e-f42fce7a0103';
  var GOLD = '#C9A55A', BRONZE = '#92722A', DEEP = '#2A1F0C', CREAM = '#FFF6E0';
  var pageLang = /\/ar(\/|$)/i.test(location.pathname) ? 'ar' : (/\/en(\/|$)/i.test(location.pathname) ? 'en' : (document.documentElement.lang || 'ar').slice(0, 2));
  if (pageLang !== 'en') pageLang = 'ar';
  var cur = pageLang;
  var T = {
    ar: { dir: 'rtl', name: 'مريم', role: 'المساعدة الذكية · وزارة التعليم العالي', live: 'متصلة الآن',
          hi: 'حيّاك الله 👋 أنا مريم، مساعدتك الذكية. أتابع طلبك، أعادل شهادتك، وأجاوبك عن أي خدمة خلال ثوانٍ.',
          bubble: ['حيّاك الله 👋 أنا مريم', 'أتابع لك حالة طلبك فوراً ⚡', 'أبي أعادل شهادتي من الخارج؟ 🎓', 'اسألني عن البعثات الدراسية ✈️'],
          chips: [['📍', 'تتبّع طلبي', 'أرغب في معرفة حالة طلبي'], ['🎓', 'معادلة شهادتي', 'درست الماجستير في بريطانيا، شو المطلوب لمعادلة شهادتي؟'],
                  ['✈️', 'البعثات الدراسية', 'أخبريني عن البعثات الدراسية للخارج'], ['🛡️', 'التحقق من شهادة', 'أرغب في التحقق من صحة شهادة اعتراف']],
          ph: 'اكتب سؤالك هنا…', pill: 'اسأل مريم', alt: 'English', ft: 'مدعوم بالذكاء الاصطناعي من Genesys Cloud', greet: 'حيّاك الله 👋 أنا مريم. اختر خدمة أو اكتب لي سؤالك مباشرة، بالعربي أو بالإنجليزي.', wr: 'اكتب رسالتك…', late: 'تأخّر الرد شوي، بحاول مرة ثانية…', fail: 'الاتصال ضعيف الحين. جرّب مرة ثانية أو اتصل على 800511.', neu: 'محادثة جديدة' },
    en: { dir: 'ltr', name: 'Mariam', role: 'AI assistant · Ministry of Higher Education', live: 'Online now',
          hi: 'Welcome 👋 I\'m Mariam, your AI assistant. I can track your application, guide your degree recognition and answer any service question in seconds.',
          bubble: ['Hi 👋 I\'m Mariam, your AI assistant', 'Track your application instantly ⚡', 'Degree from abroad? I\'ll guide you 🎓', 'Ask me about scholarships ✈️'],
          chips: [['📍', 'Track my application', 'I want to check the status of my application'], ['🎓', 'Recognise my degree', 'I did my master\'s in the UK, what do I need to get it recognised?'],
                  ['✈️', 'Scholarships', 'Tell me about scholarships to study abroad'], ['🛡️', 'Verify a certificate', 'I want to verify a recognition certificate']],
          ph: 'Type your question…', pill: 'Ask Mariam', alt: 'عربي', ft: 'AI powered by Genesys Cloud', greet: "Hi 👋 I'm Mariam. Pick a service or just type your question, in English or Arabic.", wr: 'Type your message…', late: "That's taking a moment, trying again…", fail: "The connection is weak right now. Try again, or call 800511.", neu: 'New chat' }
  };
  var IMG = 'https://api-cdn.mypurecloud.ie/uploads/v1/publicassets/images/eca30c9c-b4da-4a95-a231-5bd200e31079/';
  var CARDS = {
    ar: [['d6a359e4-39e0-4201-adc3-94aba2097b81.card-rec.jpg', 'الاعتراف بالمؤهلات', 'أرغب في الاعتراف بمؤهلي الدراسي'], ['6ff1aaab-fee4-42db-8066-91f1bac816eb.card-track.jpg', 'تتبّع طلبي', 'أرغب في معرفة حالة طلبي'], ['5b664c90-0e25-42c0-b8ae-9ddcac81ea0d.card-sch.jpg', 'البعثات الدراسية', 'أخبريني عن البعثات الدراسية للخارج'], ['bea57ab5-03fa-4b50-9eea-f8ea2d66e803.card-uni.jpg', 'التسجيل في الجامعات', 'كيف أسجل في الجامعات داخل الدولة؟'], ['2e5a7cc8-39fa-4901-bab1-0161af217ba0.card-ver.jpg', 'التحقق من الشهادات', 'أرغب في التحقق من صحة شهادة اعتراف']],
    en: [['d6a359e4-39e0-4201-adc3-94aba2097b81.card-rec.jpg', 'Qualification recognition', 'I want to get my qualification recognised'], ['6ff1aaab-fee4-42db-8066-91f1bac816eb.card-track.jpg', 'Track my application', 'I want to check the status of my application'], ['5b664c90-0e25-42c0-b8ae-9ddcac81ea0d.card-sch.jpg', 'Scholarships abroad', 'Tell me about scholarships to study abroad'], ['bea57ab5-03fa-4b50-9eea-f8ea2d66e803.card-uni.jpg', 'University admission', 'How do I apply to universities in the UAE?'], ['2e5a7cc8-39fa-4901-bab1-0161af217ba0.card-ver.jpg', 'Verify a certificate', 'I want to verify a recognition certificate']]
  };
  function langOf(t) {
    var a = (t.match(/[\u0600-\u06FF]/g) || []).length, l = (t.match(/[A-Za-z]/g) || []).length;
    if (a > l) return 'ar';
    if (l >= 4 && !a) {
      if (/^[A-Z]{2,4}-?\d{4}-?\d{3,6}$/i.test(t.trim())) return null;            // application / certificate numbers
      return (t.match(/\b\w*[2-9]\w*[a-z]\w*\b|\b(abi|abgha|shlon|wain|keef|kaif|3ndi|7ag|ana|mafi|wayed)\b/gi) || []).length >= 2 ? 'ar' : 'en';
    }
    return null;
  }

  /* 1. Hide the site's own chat */
  var css = '#chatButton,#chatForm,#minimizedChatBar{display:none!important}';
  function addCss() { if (document.getElementById('ist-hide-chat')) return; var s = document.createElement('style'); s.id = 'ist-hide-chat'; s.textContent = css; (document.head || document.documentElement).appendChild(s); }
  (function w() { if (!document.documentElement) return setTimeout(w, 20); addCss(); new MutationObserver(addCss).observe(document.documentElement, { childList: true }); })();


  /* 2. One chat, two languages. Mariam answers in the language her Genesys session was opened with, so this window keeps
        one session per language and moves between them by itself; the chat so far travels along as a silent note. */
  var WS = 'wss://webmessaging.mypurecloud.ie/v1?deploymentId=' + DEP, KEY = 'ist.mariam.v2';
  var st = { cur: cur, hist: [], S: {}, open: false };
  try { var sv = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (sv && sv.hist && Date.now() - sv.at < 36e5) { st = sv; if (st.hist.length) cur = st.cur; } } catch (e) {}
  function save() { try { st.cur = cur; st.at = Date.now(); sessionStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function uid() { return crypto.randomUUID ? crypto.randomUUID() : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, function (c) { return (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16); }); }
  var live = {}, view = null, waitTm = null, lastOut = null;
  function sess(lang) {
    if (live[lang] && !live[lang].dead) return live[lang];
    var rec = st.S[lang] || (st.S[lang] = { tok: uid(), seen: 0, ready: false });
    var s = live[lang] = { lang: lang, rec: rec, q: [], up: false, dead: false, tries: 0, ids: {} };
    s.raw = function (m) { s.ws.send(JSON.stringify({ action: 'onMessage', token: rec.tok, message: m })); };
    s.flush = function () { if (s.up && rec.ready) while (s.q.length) s.raw(s.q.shift()); };
    (function connect() {
      s.ws = new WebSocket(WS);
      s.ws.onopen = function () { s.ws.send(JSON.stringify({ action: 'configureSession', deploymentId: DEP, token: rec.tok })); };
      s.ws.onmessage = function (e) { var m; try { m = JSON.parse(e.data); } catch (x) { return; } onRaw(s, m); };
      s.ws.onclose = function () { s.up = false; if (s.dead) return; if (++s.tries > 6) { drop(s); return; } setTimeout(connect, 600 * s.tries); };
    })();
    s.ping = setInterval(function () { if (s.dead) return clearInterval(s.ping); if (s.up) try { s.ws.send(JSON.stringify({ action: 'echo', token: rec.tok, message: { type: 'Text', text: 'ping' } })); } catch (e) {} }, 25000);
    return s;
  }
  function drop(s) { s.dead = true; clearInterval(s.ping); try { s.ws.close(); } catch (e) {} if (live[s.lang] === s) delete live[s.lang]; if (st.S[s.lang] === s.rec) delete st.S[s.lang]; save(); }
  function onRaw(s, m) {
    if (m.class === 'SessionResponse' && m.code < 300 && m.body && m.body.connected !== false) {
      s.up = true; s.tries = 0;
      if (m.body.newSession !== false) {
        s.rec.ready = false;
        s.raw({ type: 'Event', events: [{ eventType: 'Presence', presence: { type: 'Join' } }], channel: { metadata: { customAttributes: { lang: s.lang, switched: '1' } } } });
        setTimeout(function () { if (!s.rec.ready) { s.rec.ready = true; s.flush(); } }, 14000);
      } else { s.rec.ready = true; s.flush(); }
      return;
    }
    if (m.class === 'SessionExpiredEvent' || m.class === 'SessionClearedEvent' || m.class === 'ConnectionClosedEvent' && 0) { var un = s.q; drop(s); if (un.length) { var n = sess(s.lang); n.q = un; } return; }
    var b = m.body || {}; if (m.type !== 'message' || b.direction !== 'Outbound') return;
    if (b.id) { if (s.ids[b.id]) return; s.ids[b.id] = 1; }
    if (b.type === 'Event') { (b.events || []).forEach(function (v) { if (v.presence && v.presence.type === 'Disconnect') s.ended = true; }); return; }
    var opts = [], c = b.content || [];
    c.forEach(function (x) { if (x.quickReply) opts.push([x.quickReply.text, x.quickReply.payload]); });
    var t = b.text || '';
    if (!s.rec.ready) { s.rec.ready = true; s.flush(); return; }                 // Mariam's opening line: the customer already asked, so it is never shown
    if (s.lang !== cur || !t && !opts.length) return;
    if (opts.length) s.survey = true;
    clearTimeout(waitTm); lastOut = null;
    st.hist.push({ w: 'b', t: t, l: s.lang, o: opts.length ? opts : undefined }); s.rec.seen = st.hist.length;
    if (s.finishing && !opts.length) drop(s);
    save(); view && view.add(st.hist[st.hist.length - 1]);
  }
  function note(s) {
    var L = st.hist.slice(s.rec.seen, -1).filter(function (h) { return h.t && !h.o; }).slice(-8); if (!L.length) return '';
    return '[Same chat so far, in the other language: ' + L.map(function (h) { return (h.w === 'u' ? 'Customer: ' : 'Mariam: ') + h.t.replace(/[\[\]\n]+/g, ' ').slice(0, 320); }).join(' | ').slice(-1500) + '] ';
  }
  function send(text) {
    text = String(text).trim(); if (!text) return;
    var lg = langOf(text); if (lg && lg !== cur) { cur = lg; view && view.paint(); }
    st.hist.push({ w: 'u', t: text, l: cur });
    if (live[cur] && (live[cur].survey || live[cur].ended)) drop(live[cur]);      // a new question after the rating starts fresh, silently
    var s = sess(cur), msg = { type: 'Text', text: note(s) + text, channel: { metadata: { customAttributes: { lang: cur, q1: text.slice(0, 200) } } } };
    s.rec.seen = st.hist.length; s.q.push(msg); s.flush(); save();
    if (view) { view.add(st.hist[st.hist.length - 1]); view.typing(true); }
    lastOut = msg; clearTimeout(waitTm);
    waitTm = setTimeout(function () { if (lastOut !== msg) return; view && view.info(T[cur].late); drop(s); st.S[cur] = null; delete st.S[cur]; var n = sess(cur); n.rec.seen = 0; msg.text = note(n) + text; n.rec.seen = st.hist.length; n.q.push(msg);
      waitTm = setTimeout(function () { if (lastOut === msg && view) { view.typing(false); view.info(T[cur].fail); } }, 40000); }, 40000);
  }
  function pick(h, o) {
    var s = live[h.l] || sess(h.l); delete h.o; h.p = o[0]; save();
    s.q.push({ type: 'Structured', text: o[0], content: [{ contentType: 'ButtonResponse', buttonResponse: { type: 'Button', payload: o[1], text: o[0] } }] }); s.flush();
    if (!/^[1-5]$/.test(o[1])) s.finishing = true;
    view.typing(true);
  }
  function fresh() { Object.keys(live).forEach(function (k) { drop(live[k]); }); st.S = {}; st.hist = []; st.gl = null; clearTimeout(waitTm); lastOut = null; save(); sess(cur); }

  /* 3. The launcher */
  var ORB = '<svg viewBox="0 0 100 100" class="spark"><path d="M50 10C53 35 65 47 90 50C65 53 53 65 50 90C47 65 35 53 10 50C35 47 47 35 50 10Z" fill="#FFF8E6"/><path d="M79 16C80 23 83 26 90 27C83 28 80 31 79 38C78 31 75 28 68 27C75 26 78 23 79 16Z" fill="#FFF8E6" opacity=".9"/><circle cx="23" cy="77" r="4" fill="#FFF8E6" opacity=".85"/></svg>';
  function ui() {
    var host = document.createElement('div'); host.id = 'ist-mariam';
    host.style.cssText = 'position:fixed;bottom:26px;right:26px;z-index:2147483000';
    document.body.appendChild(host);
    var r = host.attachShadow({ mode: 'open' });
    r.innerHTML = '<style>' +
      '@import url("https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;600;700;800&family=Inter:wght@400;600;700&display=swap");' +
      '*{box-sizing:border-box;margin:0;padding:0;font-family:"Noto Kufi Arabic",Inter,system-ui,sans-serif}' +
      '.wrap{display:flex;flex-direction:column;align-items:flex-start;gap:14px}.wrap.r{align-items:flex-end}' +
      /* orb */
      '.orbbox{position:relative;display:flex;align-items:center;gap:12px;cursor:pointer;user-select:none}.r .orbbox{flex-direction:row-reverse}' +
      '.orb{position:relative;width:78px;height:78px;flex:none;border:0;background:none;cursor:pointer;outline:none}' +
      '.aura{position:absolute;inset:-18px;border-radius:50%;background:radial-gradient(circle,rgba(233,199,122,.55),rgba(201,165,90,.18) 45%,transparent 70%);filter:blur(4px);animation:breathe 3.2s ease-in-out infinite}' +
      '@keyframes breathe{0%,100%{transform:scale(.88);opacity:.65}50%{transform:scale(1.08);opacity:1}}' +
      '.ring{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,#FFE7AD,#C9A55A,#6E5520,#F6D98F,#FFF4D6,#B08A3E,#FFE7AD);animation:spin 4s linear infinite;box-shadow:0 14px 34px rgba(110,85,32,.55)}' +
      '@keyframes spin{to{transform:rotate(360deg)}}' +
      '.core{position:absolute;inset:5px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#FFF3D1 0%,#E7C474 24%,#A67C2E 58%,#3E2B0D 100%);box-shadow:inset -8px -12px 22px rgba(40,25,5,.55),inset 6px 8px 16px rgba(255,245,215,.45);overflow:hidden}' +
      '.core::after{content:"";position:absolute;inset:-40%;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.55) 50%,transparent 60%);animation:shine 3.6s ease-in-out infinite}' +
      '@keyframes shine{0%,55%{transform:translateX(-60%)}100%{transform:translateX(60%)}}' +
      '.spark{position:absolute;inset:0;margin:auto;width:46px;height:46px;filter:drop-shadow(0 2px 6px rgba(60,40,5,.5));animation:twinkle 2.8s ease-in-out infinite}' +
      '@keyframes twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.12) rotate(12deg)}}' +
      '.orbit{position:absolute;inset:-12px;border-radius:50%;animation:spin 6s linear infinite}.orbit.b{inset:-20px;animation-duration:9s;animation-direction:reverse}' +
      '.orbit i{position:absolute;top:0;left:50%;width:7px;height:7px;margin-left:-3.5px;border-radius:50%;background:#FFE3A1;box-shadow:0 0 10px 3px rgba(255,215,140,.9)}.orbit.b i{width:5px;height:5px;background:#fff}' +
      '.badge{position:absolute;top:-2px;inset-inline-end:-2px;min-width:22px;height:22px;border-radius:11px;background:#0F9D58;color:#fff;font:700 11px Inter;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,.25)}' +
      /* bubble */
      '.bubble{position:relative;max-width:270px;background:rgba(255,252,244,.92);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(201,165,90,.45);color:' + DEEP + ';padding:12px 16px;border-radius:18px;font-size:14px;font-weight:600;line-height:1.55;box-shadow:0 14px 36px rgba(60,40,10,.22);animation:pop .5s cubic-bezier(.2,.9,.3,1.3);min-height:46px}' +
      '.bubble .caret{display:inline-block;width:2px;height:15px;background:' + BRONZE + ';margin-inline-start:2px;vertical-align:-2px;animation:blink 1s steps(2) infinite}@keyframes blink{50%{opacity:0}}' +
      '.bubble .waves{display:inline-flex;gap:2px;margin-inline-end:8px;vertical-align:-2px}.bubble .waves b{width:3px;height:12px;border-radius:2px;background:' + GOLD + ';animation:wv 1s ease-in-out infinite}' +
      '.bubble .waves b:nth-child(2){animation-delay:.15s}.bubble .waves b:nth-child(3){animation-delay:.3s}@keyframes wv{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}' +
      '@keyframes pop{from{opacity:0;transform:translateY(10px) scale(.9)}to{opacity:1;transform:none}}' +
      '.pill{max-width:0;overflow:hidden;white-space:nowrap;transition:max-width .45s ease,padding .45s;background:linear-gradient(90deg,' + BRONZE + ',#B8904A);color:#fff;font-weight:700;font-size:14.5px;border-radius:30px;padding:12px 0;box-shadow:0 10px 26px rgba(110,85,32,.45)}' +
      '.orbbox:hover .pill{max-width:180px;padding:12px 20px}' +
      /* panel */
      '.panel{width:380px;border-radius:28px;overflow:hidden;background:rgba(255,253,248,.96);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 40px 90px rgba(40,28,8,.38),0 0 0 1px rgba(201,165,90,.35);animation:rise .55s cubic-bezier(.2,.9,.25,1.15)}' +
      '@keyframes rise{from{opacity:0;transform:translateY(24px) scale(.94)}to{opacity:1;transform:none}}' +
      '.hd{position:relative;padding:22px 20px 26px;color:' + CREAM + ';background:linear-gradient(140deg,#1F170A 0%,#3B2A0F 45%,#7A5C22 100%);overflow:hidden}' +
      '.blob{position:absolute;border-radius:50%;filter:blur(26px);opacity:.75;animation:float 9s ease-in-out infinite}' +
      '.blob.a{width:180px;height:180px;background:#C9A55A;top:-80px;inset-inline-end:-50px}.blob.b{width:140px;height:140px;background:#8A6A2A;bottom:-70px;inset-inline-start:-30px;animation-delay:-3s}' +
      '@keyframes float{0%,100%{transform:translate(0,0)}50%{transform:translate(-18px,14px)}}' +
      '.dots{position:absolute;inset:0;background-image:radial-gradient(rgba(255,235,190,.22) 1px,transparent 1.2px);background-size:16px 16px}' +
      '.top{position:relative;display:flex;align-items:center;gap:14px}' +
      '.mini{position:relative;width:58px;height:58px;flex:none}.mini .ring{box-shadow:none}.mini .core{inset:4px}.mini .spark{width:32px;height:32px}' +
      '.talk{position:absolute;inset:-8px;border-radius:50%;border:2px solid rgba(255,227,161,.7);animation:talk 1.8s ease-out infinite}.talk.b{animation-delay:.9s}' +
      '@keyframes talk{from{transform:scale(.85);opacity:1}to{transform:scale(1.45);opacity:0}}' +
      '.nm{font-size:21px;font-weight:800;letter-spacing:.2px}.rl{font-size:12px;opacity:.85;margin-top:2px}' +
      '.live{display:inline-flex;align-items:center;gap:6px;margin-top:6px;font-size:11.5px;background:rgba(255,255,255,.12);padding:3px 10px;border-radius:20px}.live i{width:7px;height:7px;border-radius:50%;background:#4ADE80;box-shadow:0 0 8px #4ADE80}' +
      '.x{position:absolute;top:12px;inset-inline-end:12px;width:30px;height:30px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:15px;cursor:pointer;z-index:2}' +
      '.lang{position:absolute;top:12px;inset-inline-end:50px;height:30px;padding:0 12px;border-radius:16px;border:1px solid rgba(255,235,190,.45);background:transparent;color:' + CREAM + ';font:600 12px Inter,"Noto Kufi Arabic";cursor:pointer;z-index:2}' +
      '.bd{padding:18px 20px 16px;margin-top:-12px;position:relative;background:linear-gradient(#FFFDF8,#FBF6EA);border-radius:22px 22px 0 0}' +
      '.msg{font-size:14.5px;line-height:1.75;color:#2B2416;background:#fff;border:1px solid #EFE6D2;border-radius:18px;padding:13px 15px;box-shadow:0 4px 14px rgba(120,90,30,.06)}' +
      '.chips{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:14px}' +
      '.chip{display:flex;align-items:center;gap:8px;border:1px solid #EADFC6;background:#fff;border-radius:16px;padding:11px 12px;font-size:13px;font-weight:700;color:#4A3812;cursor:pointer;text-align:start;transition:all .18s}' +
      '.chip span{font-size:17px}.chip:hover{border-color:' + GOLD + ';box-shadow:0 8px 18px rgba(146,114,42,.18);transform:translateY(-2px)}' +
      '.ask{display:flex;gap:8px;margin-top:14px;background:#fff;border:1.5px solid #E5D7B6;border-radius:18px;padding:6px;transition:border .2s}.ask:focus-within{border-color:' + BRONZE + ';box-shadow:0 0 0 4px rgba(201,165,90,.18)}' +
      '.ask input{flex:1;border:0;outline:0;font-size:14px;padding:8px 10px;background:transparent;color:#2B2416}' +
      '.ask button{width:42px;height:42px;border-radius:14px;border:0;cursor:pointer;background:linear-gradient(135deg,' + GOLD + ',' + BRONZE + ');color:#fff;font-size:18px;box-shadow:0 6px 14px rgba(146,114,42,.4)}' +
      '.ft{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:12px;font:600 11px Inter,"Noto Kufi Arabic";color:#A08A5C}.ft i{width:6px;height:6px;border-radius:50%;background:' + GOLD + '}' +
      '.panel{display:flex;flex-direction:column}.panel.chat{width:410px;height:min(690px,calc(100vh - 60px))}.panel.chat .hd{padding:14px 18px 24px;flex:none}.panel.chat .mini{width:44px;height:44px}.panel.chat .mini .spark{width:24px;height:24px}.panel.chat .nm{font-size:17px}.panel.chat .rl{display:none}.panel.chat .live{margin-top:3px}' +
      '.panel.chat .bd{flex:1;min-height:0;display:flex;flex-direction:column;padding:0}.panel.chat #hi,.panel.chat #chips{display:none}.log{display:none}.panel.chat .log{display:flex;flex-direction:column;gap:9px;flex:1;min-height:0;overflow-y:auto;padding:18px 16px 8px;scroll-behavior:smooth;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#DCCB9F transparent}' +
      '.panel.chat .ask{margin:6px 14px 0}.panel.chat .ft{margin:8px 0 12px}' +
      '.bb{max-width:86%;padding:11px 14px;border-radius:18px;font-size:14.5px;line-height:1.75;color:#2B2416;background:#fff;border:1px solid #EFE6D2;align-self:flex-start;border-end-start-radius:6px;overflow-wrap:anywhere;animation:pop .3s ease-out}.bb.u{align-self:flex-end;background:linear-gradient(135deg,' + BRONZE + ',#7A5F1F);color:#fff;border:0;border-start-start-radius:18px;border-end-start-radius:18px;border-end-end-radius:6px}.bb[dir=ltr]{text-align:left}.bb[dir=rtl]{text-align:right}.bb b{font-weight:700}.bb a{color:' + BRONZE + ';font-weight:700}.bb p+p,.bb ul+p,.bb p+ul{margin-top:7px}.bb ul{padding-inline-start:18px}' +
      '.inf{align-self:center;font-size:12.5px;color:#8A744A;text-align:center;padding:2px 10px}' +
      '.ty{display:flex;gap:5px;padding:15px 16px}.ty i{width:7px;height:7px;border-radius:50%;background:' + GOLD + ';animation:tb 1.1s ease-in-out infinite}.ty i:nth-child(2){animation-delay:.15s}.ty i:nth-child(3){animation-delay:.3s}@keyframes tb{0%,60%,100%{transform:none;opacity:.5}30%{transform:translateY(-5px);opacity:1}}' +
      '.cards{display:flex;gap:10px;overflow-x:auto;flex:none;padding:2px 2px 10px;scrollbar-width:thin;scrollbar-color:#DCCB9F transparent}.card{flex:0 0 150px;border:1px solid #EADFC6;border-radius:16px;overflow:hidden;background:#fff;cursor:pointer;padding:0;text-align:start;transition:transform .18s,box-shadow .18s}.card:hover{transform:translateY(-3px);box-shadow:0 10px 20px rgba(146,114,42,.2)}.card img{display:block;width:100%;height:76px;object-fit:cover}.card span{display:block;padding:9px 11px;font-size:13px;font-weight:700;color:#4A3812;line-height:1.45}' +
      '.qr{display:flex;gap:7px;flex-wrap:wrap;align-self:flex-start}.qr button{border:1.5px solid #E0CD9C;background:#fff;border-radius:14px;padding:9px 13px;font-size:14px;font-weight:700;color:#5B4313;cursor:pointer;min-height:42px;transition:background .15s}.qr button:hover{background:#FBF1D9}.qr.s button{font-size:22px;padding:4px 9px;color:#DCC48A;line-height:1.3}.qr.s button.on{color:#D9A32B;background:#FFF8E6}' +
      '.x,.lang{min-width:30px}button:focus-visible{outline:2px solid ' + GOLD + ';outline-offset:2px}.ask input,.ask input:focus{outline:0!important;box-shadow:none!important}.zz{outline:2px solid ' + GOLD + ';outline-offset:2px}@media(max-width:480px){.panel,.panel.chat{width:calc(100vw - 24px)}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}' +
      '.hide{display:none!important}' +
      '</style>' +
      '<div class="wrap" id="wrap">' +
      '<div class="panel hide" id="panel"><div class="hd"><div class="blob a"></div><div class="blob b"></div><div class="dots"></div>' +
      '<button class="lang" id="lang"></button><button class="x" id="x" aria-label="Close">✕</button>' +
      '<div class="top"><div class="mini"><span class="talk"></span><span class="talk b"></span><span class="ring"></span><span class="core"></span>' + ORB + '</div>' +
      '<div><div class="nm" id="nm"></div><div class="rl" id="rl"></div><div class="live"><i></i><span id="lv"></span></div></div></div></div>' +
      '<div class="bd" id="bd"><div class="log" id="log" role="log" aria-live="polite"></div><div class="msg" id="hi"></div><div class="chips" id="chips"></div>' +
      '<form class="ask" id="ask"><input id="q" autocomplete="off"><button type="submit" aria-label="Send">➤</button></form>' +
      '<div class="ft"><i></i><span id="ft"></span><i></i></div></div></div>' +
      '<div class="bubble hide" id="bubble"><span class="waves"><b></b><b></b><b></b></span><span id="bt"></span><span class="caret"></span></div>' +
      '<div class="orbbox" id="ob"><button class="orb" id="orb" aria-label="Mariam"><span class="aura"></span><span class="orbit"><i></i></span><span class="orbit b"><i></i></span>' +
      '<span class="ring"></span><span class="core"></span>' + ORB + '<span class="badge" id="badge">1</span></button><div class="pill" id="pill"></div></div>' +
      '</div>';
    var $ = function (i) { return r.getElementById(i); };
    var panel = $('panel'), bubble = $('bubble'), log = $('log'), open = false, chat = false, twTimer = null, ty = null;
    function paint() {
      var t = T[cur];
      $('wrap').className = 'wrap r';
      panel.dir = t.dir; bubble.dir = t.dir;
      $('nm').textContent = t.name; $('rl').textContent = t.role; $('lv').textContent = t.live; $('hi').textContent = t.hi;
      $('q').placeholder = chat ? t.wr : t.ph; $('pill').textContent = '✨ ' + t.pill; $('lang').textContent = chat ? t.neu : t.alt; $('ft').textContent = t.ft;
      var ch = $('chips'); ch.textContent = '';
      t.chips.forEach(function (c) { var b = document.createElement('button'); b.className = 'chip'; b.type = 'button';
        var s = document.createElement('span'); s.textContent = c[0]; b.appendChild(s); b.appendChild(document.createTextNode(c[1]));
        b.onclick = function () { start(c[2]); }; ch.appendChild(b); });
    }
    function typeLoop(i) {
      clearTimeout(twTimer); if (open) return;
      var lines = T[cur].bubble, s = lines[i % lines.length], k = 0; $('bt').textContent = '';
      bubble.classList.remove('hide');
      (function step() { if (open) return; $('bt').textContent = s.slice(0, ++k); if (k < s.length) twTimer = setTimeout(step, 38); else twTimer = setTimeout(function () { typeLoop(i + 1); }, 2600); })();
    }
    function mk(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
    function rich(el, t) {                                                          // plain text to paragraphs, lists, bold and links, never as HTML
      var ul = null; t.split(/\n+/).forEach(function (ln) {
        ln = ln.trim(); if (!ln) return; var li = /^([-•*]|\d+[.)])\s+/.test(ln), box;
        if (li) { if (!ul) { ul = mk('ul'); el.appendChild(ul); } box = mk('li'); ul.appendChild(box); ln = ln.replace(/^([-•*]|\d+[.)])\s+/, ''); } else { ul = null; box = mk('p'); el.appendChild(box); }
        ln.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https:\/\/[^)\s]+\)|https:\/\/[^\s)،]+)/).forEach(function (p) {
          var m; if (/^\*\*/.test(p)) box.appendChild(mk('b', '', p.slice(2, -2)));
          else if ((m = p.match(/^\[([^\]]+)\]\((https:[^)]+)\)$/)) || /^https:/.test(p)) { var a = mk('a', '', m ? m[1] : p.replace(/^https:\/\/(www\.)?/, '').slice(0, 40)); a.href = m ? m[2] : p; a.target = '_blank'; a.rel = 'noopener'; box.appendChild(a); }
          else box.appendChild(document.createTextNode(p));
        });
      });
    }
    function down() { log.scrollTop = log.scrollHeight; }
    function typing(v) { if (ty) { ty.remove(); ty = null; } if (v) { ty = mk('div', 'bb ty'); ty.setAttribute('aria-hidden', 'true'); for (var i = 0; i < 3; i++) ty.appendChild(mk('i')); log.appendChild(ty); down(); } }
    function add(h) {
      typing(false); if (h.t) { var e = mk('div', 'bb' + (h.w === 'u' ? ' u' : '')); e.dir = langOf(h.t) ? T[langOf(h.t)].dir : T[h.l].dir; rich(e, h.t); log.appendChild(e); }
      if (h.o) {
        var stars = h.o.length === 5 && h.o.every(function (o) { return /^[1-5]$/.test(o[1]); }), q = mk('div', 'qr' + (stars ? ' s' : ''));
        h.o.forEach(function (o, i) { var b = mk('button', '', stars ? '★' : o[0]); b.type = 'button'; if (stars) { b.setAttribute('aria-label', o[1] + ' / 5'); var lit = function (n) { [].forEach.call(q.children, function (c, j) { c.classList.toggle('on', j <= n); }); }; b.onmouseenter = function () { if (!q.done) lit(i); }; b.onfocus = b.onmouseenter; }
          b.onclick = function () { if (q.done) return; q.done = 1; if (stars) lit(i); [].forEach.call(q.children, function (c) { if (!stars && c !== b) c.remove(); c.disabled = true; }); pick(h, o); }; q.appendChild(b); });
        if (stars) q.dir = 'ltr'; log.appendChild(q);
      }
      down();
    }
    function hello() {
      var e = mk('div', 'bb'); var gl = st.gl || (st.gl = cur); e.dir = T[gl].dir; rich(e, T[gl].greet); log.appendChild(e);
      var c = mk('div', 'cards'); CARDS[gl].forEach(function (d) { var b = mk('button', 'card'); b.type = 'button'; var im = mk('img'); im.src = IMG + d[0]; im.alt = ''; b.appendChild(im); b.appendChild(mk('span', '', d[1])); b.onclick = function () { send(d[2]); }; c.appendChild(b); }); log.appendChild(c);
    }
    function toChat() { if (chat) return; chat = true; panel.classList.add('chat'); log.textContent = ''; hello(); st.hist.forEach(add); paint(); st.open = true; save(); }
    function showPanel(v) { open = v; panel.classList.toggle('hide', !v); $('ob').classList.toggle('hide', v && chat); if (v) { bubble.classList.add('hide'); $('badge').classList.add('hide'); sess(cur); if (chat) down(); setTimeout(function () { $('q').focus(); }, 300); } else typeLoop(0); if (chat) { st.open = v; save(); } }
    function start(text) { toChat(); $('ob').classList.add('hide'); if (text) send(text); $('q').focus(); }
    view = { add: add, typing: typing, paint: paint, info: function (t) { typing(false); log.appendChild(mk('div', 'inf', t)); typing(true); down(); } };
    paint();
    $('orb').onclick = function () { showPanel(!open); };
    $('pill').onclick = function () { showPanel(true); };
    $('x').onclick = function () { showPanel(false); };
    $('lang').onclick = function () { if (chat) { fresh(); log.textContent = ''; ty = null; hello(); $('q').focus(); return; } cur = cur === 'ar' ? 'en' : 'ar'; paint(); save(); sess(cur); };
    $('ask').onsubmit = function (e) { e.preventDefault(); var v = $('q').value.trim(); if (!v) return; $('q').value = ''; if (chat) send(v); else start(v); };
    $('q').addEventListener('keydown', function (e) { e.stopPropagation(); });
    if (st.hist.length) { toChat(); if (st.S[cur]) sess(cur); if (sv && sv.open) showPanel(true); }
    setTimeout(function () { typeLoop(0); }, 1800);
  }
  var started = false;
  function go() { if (started) return; if (!document.head || !document.body) return setTimeout(go, 50); started = true; ui(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  setTimeout(go, 50);
})();
