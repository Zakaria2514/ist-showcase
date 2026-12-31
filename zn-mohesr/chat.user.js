// ==UserScript==
// @name         MOHESR - Mariam AI assistant (Genesys demo, ZN)
// @namespace    ist-demo-studio
// @version      3.2
// @description  Mariam (Genesys Cloud AVA) on mohesr.gov.ae in this browser only: one chat in Arabic and English that reads uploaded certificates, prepares the request, opens a Genesys case and hands over to a colleague.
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
  function langOf(t) {                                                             // full English text = English, full Arabic text = Arabic, a mix or only numbers = stay as we are
    var s = t.replace(/\b[A-Za-z]{2,4}[- ]?\d{4}[- ]?\d{3,6}\b/g, ' ').replace(/https?:\S+/g, ' '), ar = /[\u0600-\u06FF]/.test(s);
    if (ar) s = s.replace(/\bUAE PASS\b|\b[A-Z]{2,5}\b/g, ' ');                     // PDF, MBA or UAE PASS inside an Arabic sentence is still Arabic
    var en = /[A-Za-z]/.test(s); return ar && !en ? 'ar' : en && !ar ? 'en' : null;
  }

  /* 1. Hide the site's own chat */
  var css = '#chatButton,#chatForm,#minimizedChatBar,#ist-mariam:not([data-v]),#genesys-messenger,#genesys-mxg-frame,.genesys-mxg-frame,.genesys-mxg-launcher-frame,.genesys-app{display:none!important}';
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
    var up = /#\s*UPLOAD\b/i.test(t), agt = /#\s*AGENT\b/i.test(t); t = t.replace(/\s*#\s*(UPLOAD|AGENT)\b\.?/gi, '').trim();
    if (t && !opts.length && lastOut && !lastOut.rt) { var ra = (t.match(/[\u0600-\u06FF]/g) || []).length, rl = (t.match(/[A-Za-z]/g) || []).length; if (ra + rl > 15 && (ra > rl ? 'ar' : 'en') !== s.lang) { console.warn('ist-mariam wrong language, asking again'); lastOut.rt = 1; var am = lastOut; drop(s); var ns = sess(s.lang); am.text = am.mk(ns); ns.rec.seen = st.hist.length; ns.q.push(am); return; } }
    clearTimeout(waitTm); lastOut = null;
    st.hist.push({ w: 'b', t: t, l: s.lang, o: opts.length ? opts : undefined }); s.rec.seen = st.hist.length;
    if (s.finishing && !opts.length) drop(s);
    save(); view && view.add(st.hist[st.hist.length - 1]);
    if (agt || st.wantAg && !opts.length) { st.wantAg = 0; setTimeout(startAgent, 500); }
    else if (up && !(st.k && !st.k.no)) card('up', { n: 'cert' });
    else if (!opts.length) afterReply();
  }
  function note(s, hid) {
    var L = st.hist.slice(s.rec.seen, hid ? undefined : -1).filter(function (h) { return h.t && !h.o; }).slice(-8); if (!L.length) return '';
    return '[Same chat so far, in the other language: ' + L.map(function (h) { return (h.w === 'u' ? 'Customer: ' : h.w === 'a' ? 'Colleague from Student Services: ' : 'Mariam: ') + h.t.replace(/[\[\]\n]+/g, ' ').slice(0, 320); }).join(' | ').slice(-1500) + '] ';
  }
  function send(text, o) {
    o = o || {}; text = String(text).replace(/[\[\]]/g, '').trim(); if (!text && !o.ev) return;
    var lg = o.ev ? null : langOf(text); if (lg && lg !== cur) { cur = lg; view && view.paint(); }
    if (text) { st.hist.push({ w: 'u', t: text, l: cur }); view && view.add(st.hist[st.hist.length - 1]); save(); }
    if (st.ag && ag) { if (text) ag.text(text); return; }
    view && view.typing(true);
    var ev = o.ev || '', pre = null, m;
    if (!o.ev) {
      if (/\b(talk|speak|connect|transfer|chat)\b.{0,24}\b(agent|person|human|employee|someone|colleague)\b|(كلم|تكلم|حولني|حوليني|أبي|ابي|أبغى).{0,18}(موظف|شخص|إنسان حقيقي)/i.test(text) && !/\b(are you|انت|إنت|أنت)\b/i.test(text)) st.wantAg = 1;
      if ((m = text.toUpperCase().match(/\b(REC|ATT)[- ]?(20\d\d)[- ]?(\d{5})\b/))) { var no = m[1] + '-' + m[2] + '-' + m[3], k = recs().filter(function (x) { return x.no === no; })[0]; if (k) { st.k = k; pre = sync(k); } }
      else if ((m = text.toUpperCase().match(/\bEQ[- ]?(20\d\d)[- ]?(\d{6})\b/)) && recs().some(function (x) { return x.eq === 'EQ-' + m[1] + '-' + m[2]; })) { var q = recs().filter(function (x) { return x.eq === 'EQ-' + m[1] + '-' + m[2]; })[0]; ev = 'Ministry record for ' + q.eq + ': genuine and valid. Holder ' + (q.pass || q.name) + ', ' + q.degree + ', ' + q.uni + ', issued ' + fmt(q.iss, 'en') + '. NEXT: confirm it in one or two sentences.'; card('verify', { ok: true, no: q.eq, name: q.pass || q.name, degree: q.degree, uni: q.uni, iss: q.iss }); }
      else if (st.k && st.k.no && !st.k.eq && /status|update|news|ready|approved|where|happen|progress|request|application|حالة|جديد|وصل|جهز|جاهز|طلبي|صار|خلص|أخبار|اخبار/i.test(text)) pre = sync(st.k);
    }
    Promise.resolve(pre).then(function () { deliver(text, ev); });
  }
  function deliver(text, ev) {
    if (st.k && st.k.no && st.k.status === 'approved' && st.k.path === 'uae' && !st.k.eq) { issue(); st.k.show = 'approved'; }
    if (live[cur] && (live[cur].survey || live[cur].ended)) drop(live[cur]);      // a new question after the rating starts fresh, silently
    var hid = !text, body = function (n) { return deskNote(ev) + note(n, hid) + (text || '(The customer is waiting for your reply.)'); };
    var s = sess(cur), msg = { type: 'Text', text: body(s), channel: { metadata: { customAttributes: { lang: cur, q1: (text || 'document').slice(0, 200) } } } };
    s.rec.seen = st.hist.length; s.q.push(msg); s.flush(); save();
    if (view) view.typing(true);
    msg.mk = body; lastOut = msg; clearTimeout(waitTm);
    waitTm = setTimeout(function () { if (lastOut !== msg) return; view && view.info(T[cur].late); drop(s); st.S[cur] = null; delete st.S[cur]; var n = sess(cur); n.rec.seen = 0; msg.text = body(n); n.rec.seen = st.hist.length; n.q.push(msg);
      waitTm = setTimeout(function () { if (lastOut === msg && view) { view.typing(false); view.info(T[cur].fail); } }, 40000); }, 40000);
  }
  function pick(h, o) {
    var s = live[h.l] || sess(h.l); delete h.o; h.p = o[0]; save();
    s.q.push({ type: 'Structured', text: o[0], content: [{ contentType: 'ButtonResponse', buttonResponse: { type: 'Button', payload: o[1], text: o[0] } }] }); s.flush();
    if (!/^[1-5]$/.test(o[1])) s.finishing = true;
    view.typing(true);
  }
  function fresh() { Object.keys(live).forEach(function (k) { drop(live[k]); }); if (st.ag) endAgent(false); st.k = null; st.wantAg = 0; try { sessionStorage.removeItem(IK); } catch (e) {} st.S = {}; st.hist = []; st.gl = null; clearTimeout(waitTm); lastOut = null; save(); sess(cur); }

  function docRead(raw, conf) {
    var L = raw.split(/\n+/).map(function (x) { return x.replace(/[|_~=«»©®°“”"]/g, ' ').replace(/\s+/g, ' ').trim(); }).filter(function (x) { return x.length > 1; }), t = L.join('\n'), low = t.toLowerCase(), d = { type: 'other', name: '', degree: '', uni: '', year: '', place: '', uae: false, lang: 'en', names: [], no: '' };
    var words = (t.match(/[A-Za-zÀ-ÿ\u0600-\u06FF]{3,}/g) || []).length; if (words < 6 || conf < 45) { d.type = 'unclear'; return d; }
    var has = function (r) { return r.test(low); };
    var tc = function (s) { return s.toLowerCase().replace(/(^|[\s'\-])([a-zà-ÿ])/g, function (m, a, b) { return a + b.toUpperCase(); }); };
    var isName = function (s) { s = s.replace(/^(mr|mrs|ms|miss|dr)\.?\s+/i, ''); return /^[A-Za-zÀ-ÿ'\-. ]{5,60}$/.test(s) && s.split(' ').length >= 2 && s.split(' ').length <= 7 && !/universit|college|institut|degree|bachelor|master|doctor|diploma|faculty|school|sample|certif|requirement|satisf|having|with|the |confer|award|upon|honou?r/i.test(s); };
    var after = function (r) { for (var i = 0; i < L.length; i++) { var m = L[i].match(r); if (m) { var rest = L[i].slice(m.index + m[0].length).replace(/^[\s:.,-]+/, ''); if (rest.length > 1) return rest; if (L[i + 1]) return L[i + 1]; } } return ''; };
    var eq = t.match(/EQ[-\s]?(20\d\d)[-\s]?(\d{5,6})/i); if (eq) d.no = 'EQ-' + eq[1] + '-' + eq[2];
    var fr = (low.match(/\b(universit[ée]|dipl[oô]me|certifions|le pr[ée]sident|licence en|mention|universit[aä]t|zeugnis|urkunde|hochschule|universidad|t[ií]tulo|licenciado|universit[aà] degli|laurea|[üu]niversitesi|diploması|университет)\b/g) || []).length;
    if (eq && has(/recognition|اعتراف/)) d.type = 'report';
    else if (has(/passport|passeport|جواز/) || /<<</.test(raw) || has(/surname[\s\S]*given name/)) d.type = 'passport';
    else if (has(/marriage|name change|deed poll|عقد زواج|زواج/)) d.type = 'namechange';
    else if (has(/legal translation|certified translation|sworn .*translat|ترجمة قانونية/)) d.type = 'translation';
    else if (has(/transcript|\bgpa\b|كشف درجات/)) d.type = 'transcript';
    else if (has(/bachelor|master|doctor|diploma|degree|licence|graduat|bakal|laurea|diplôme|بكالوريوس|ماجستير|دكتوراه|شهادة/)) d.type = 'certificate';
    if (d.type === 'certificate' && fr >= 2 && !has(/this is to certify|has been (awarded|conferred)|degree of/)) d.lang = 'other';
    var ys = (t.match(/\b(19[89]\d|20[0-3]\d)\b/g) || []).map(Number); if (ys.length) d.year = String(Math.max.apply(null, ys.filter(function (y) { return y < 2028; })));
    d.uae = has(/united arab emirates|\bu\.?a\.?e\b|\bdubai\b|abu dhabi|sharjah|\bajman\b|al ain\b|fujairah|ras al khaimah|الإمارات|دبي|أبوظبي|الشارقة/);
    d.uni = (L.filter(function (x) { return /universit|college|institut|academy|hochschule|جامعة|كلية/i.test(x) && x.length < 80 && !/certif(y|ions)|require|degree of/i.test(x); })[0] || '').replace(/^[^A-Za-zÀ-ÿ\u0600-\u06FF]+/, '').replace(/^\S\s+(?=[A-Z])/, '').split(',')[0].trim();
    var di = L.map(function (x) { return /\b(bachelor|master|doctor|diploma|associate|licence|phd|mba|b\.?sc|m\.?sc)\b|بكالوريوس|ماجستير|دكتوراه/i.test(x) && !/certificate|vice|require/i.test(x) ? x : ''; }).filter(Boolean)[0] || ''; d.degree = di.replace(/^.*?\b(degree of|diploma of)\s+(?=bachelor|master|doctor)/i, '').replace(/^(the|of)\s+/i, '').trim();
    if (d.type === 'passport') {
      var sn = after(/^.*surname[^A-Za-z]*(\/[^:]*)?/i), gn = after(/given names?/i), mz = raw.replace(/ /g, '').match(/P[<A-Z][A-Z<]{3}([A-Z]+)<<([A-Z<]+)/);
      if (!/^[A-Z' \-]{2,40}$/i.test(sn) && mz) sn = mz[1]; if (!/^[A-Z' \-]{2,40}$/i.test(gn) && mz) gn = mz[2].replace(/<+/g, ' ').trim();
      d.name = tc((gn + ' ' + sn).replace(/[^A-Za-z' \-]/g, '').replace(/\s+/g, ' ').trim());
    } else {
      var n = after(/(certify that|certifies that|certifions que|conferred (up)?on|awarded to|presented to|granted to|admitted)\b/i); if (!isName(n)) n = after(/^(name|student|holder)\b(?!.*(before|after))/i);
      if (!isName(n)) n = L.filter(function (x) { return isName(x) && x.replace(/[^A-Z]/g, '').length >= 2 && !/kingdom|emirates|office|registrar|president|chancellor|dean|secr|france|analytics|science/i.test(x); })[0] || '';
      d.name = tc(n.replace(/^(mr|mrs|ms|miss|dr)\.?\s+/i, '').trim());
    }
    d.names = t; return d;
  }
  function nameParts(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z\u0600-\u06ff ]/g, ' ').split(/\s+/).map(function (x) { return x.replace(/^(al|el)(?=[a-z]{4,})/, ''); }).filter(function (x) { return x.length > 1 && !/^(al|el|bin|bint|ibn)$/.test(x); }); }
  function near(a, b) { if (a === b) return true; if (Math.abs(a.length - b.length) > 1 || a.length < 4) return false; var i = 0, j = 0, e = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; } else { if (++e > 1) return false; if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; } } } return e + (a.length - i) + (b.length - j) <= 1; }
  function sameName(a, b) { a = nameParts(a); b = nameParts(b); if (!a.length || !b.length) return false; var s = a.length <= b.length ? a : b, l = s === a ? b : a; return s.every(function (x) { return l.some(function (y) { return near(x, y); }); }); }
  /* 2b. The document desk: reads the uploaded papers in this browser, checks them, prepares the request, opens a real case in Genesys. */
  var D = {
    ar: { up: { cert: 'ارفع شهادتك', pass: 'ارفع صفحة الجواز', name: 'ارفع مستند تغيير الاسم', trans: 'ارفع الترجمة القانونية', trsc: 'ارفع كشف الدرجات' }, upS: 'صورة أو ملف PDF. اسحب الملف هنا أو اضغط للاختيار', choose: 'اختيار ملف', reading: 'أقرأ المستند…', read: 'تمت القراءة', bad: 'غير واضح', sent: 'تم الإرسال للموظف',
          got: 'هذا اللي قرأته من شهادتك. صحيح؟', f: { name: 'الاسم', degree: 'المؤهل', uni: 'الجامعة', year: 'سنة التخرج', path: 'مكان الدراسة' }, out: 'خارج الدولة', ins: 'داخل الدولة', yes: 'نعم، صحيح', okd: 'تم التأكيد', okMsg: 'نعم، البيانات صحيحة',
          req: 'طلبك', cert: 'شهادة التخرج', pass: 'جواز السفر', name: 'إثبات تغيير الاسم', trans: 'ترجمة قانونية', trsc: 'كشف الدرجات', id: 'الهوية', idv: 'تجريبي', ok: 'مكتمل', need: 'مطلوب', fee: 'الرسوم الآن', feeL: 'تقرير الاعتراف لاحقاً', time: 'مدة الخدمة', wd: 'يوم عمل', wd3: 'أيام عمل', aed: 'درهم', pay: 'ادفع وقدّم الطلب', paying: 'جاري التقديم…', smp: 'دفع تجريبي، لن يُخصم أي مبلغ', payMsg: 'دفعت وقدّمت الطلب',
          done: 'تم تقديم الطلب', num: 'رقم الطلب', exp: 'المتوقع', st: ['تم التقديم', 'التحقق من الجامعة', 'مراجعة الوزارة', 'التقرير جاهز'], st2: ['تم التقديم', 'مراجعة الوزارة', 'التصديق جاهز'], later: 'بعد مرور الوقت', pay50: 'ادفع 50 درهم واستلم التقرير', pay50Msg: 'دفعت رسوم التقرير', rep: 'تقرير الاعتراف جاهز', repU: 'التصديق جاهز', dl: 'تنزيل التقرير', repN: 'رقم التقرير', valid: 'شهادة صحيحة', invalid: 'لا تطابق السجل',
          ag: 'جاري تحويلك لزميل من خدمات الطلبة', agS: 'يوصله ملخص المحادثة ومستنداتك، ما تحتاج تعيد شي.', back: 'الرجوع لمريم', agEnd: 'انتهت المحادثة مع الموظف. مريم معك من جديد.', agN: 'موظف خدمات الطلبة', agName: 'خدمات الطلبة', type: 'هذا النوع غير مدعوم. ارفع صورة أو PDF.' },
    en: { up: { cert: 'Upload your certificate', pass: 'Upload the passport page', name: 'Upload the name change paper', trans: 'Upload the legal translation', trsc: 'Upload the transcript' }, upS: 'Photo, image or PDF. Drop it here or tap to choose', choose: 'Choose file', reading: 'Reading the document…', read: 'Read', bad: 'Not clear', sent: 'Sent to the colleague',
          got: 'This is what I read on your certificate. Is it right?', f: { name: 'Name', degree: 'Qualification', uni: 'University', year: 'Graduation year', path: 'Studied' }, out: 'Outside the UAE', ins: 'In the UAE', yes: 'Yes, that\'s right', okd: 'Confirmed', okMsg: 'Yes, that\'s right',
          req: 'Your request', cert: 'Graduation certificate', pass: 'Passport page', name: 'Proof of name change', trans: 'Legal translation', trsc: 'Academic transcript', id: 'Identity', idv: 'sample', ok: 'Done', need: 'Needed', fee: 'To pay now', feeL: 'Recognition report, later', time: 'Service time', wd: 'working days', wd3: 'working days', aed: 'AED', pay: 'Pay and submit', paying: 'Submitting…', smp: 'Sample payment, nothing is charged', payMsg: 'I\'ve paid and submitted it',
          done: 'Request submitted', num: 'Request number', exp: 'Expected by', st: ['Submitted', 'University check', 'Ministry review', 'Report ready'], st2: ['Submitted', 'Ministry review', 'Attestation ready'], later: 'Some time later', pay50: 'Pay AED 50 and get the report', pay50Msg: 'I\'ve paid the report fee', rep: 'Your recognition report is ready', repU: 'Your attestation is ready', dl: 'Download the report', repN: 'Report number', valid: 'Genuine certificate', invalid: 'Does not match the record',
          ag: 'Bringing in a colleague from Student Services', agS: 'They get a summary and your documents, so you don\'t repeat anything.', back: 'Back to Mariam', agEnd: 'The chat with our colleague has ended. Mariam is with you again.', agN: 'Student Services', agName: 'Student Services', type: 'That file type isn\'t supported. Upload an image or a PDF.' }
  };
  var RK = 'ist.mariam.requests', IK = 'ist.mariam.imgs', BASE = 'https://zakaria2514.github.io/ist-showcase/zn-mohesr/sample-';
  var STAT = { 'ef896de3-3dff-462c-a0cc-34a9fa8f65e6': 'paper', '9a11dbf6-d9f6-4921-a6fc-97342b16f277': 'approved', '357a964e-c185-4bab-ad6d-690638981a20': 'rejected', '15ce3535-b550-4014-b5cc-2d7e4ba874c3': 'review' };
  function recs() { try { return JSON.parse(localStorage.getItem(RK) || '[]'); } catch (e) { return []; } }
  function keep(k) { if (!k || !k.no) return; var a = recs().filter(function (x) { return x.no !== k.no; }); a.push(k); try { localStorage.setItem(RK, JSON.stringify(a.slice(-30))); } catch (e) {} }
  function imgs() { try { return JSON.parse(sessionStorage.getItem(IK) || '[]'); } catch (e) { return []; } }
  function keepImg(n, d) { var a = imgs(); a.push({ n: n, d: d }); try { sessionStorage.setItem(IK, JSON.stringify(a.slice(-6))); } catch (e) {} }
  function today(k) { return k && k.now ? new Date(k.now) : new Date(); }
  function addWd(d, n) { d = new Date(d); while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() % 6 && !(d.getMonth() === 0 && d.getDate() === 1)) n--; } return d; }
  function fmt(d, l) { return new Date(d).toLocaleDateString(l === 'ar' ? 'ar-AE-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); }
  function rnd(n) { var s = ''; while (s.length < n) s += Math.floor(Math.random() * 9) + 1; return s; }
  function days(k) { return k.path === 'uae' ? 3 : 18; }
  function need(k) {
    if (k.status === 'paper' && !k.trscOk) return 'trsc'; if (k.no) return '';
    if (!k.conf) return 'cert'; if (k.path === 'uae') return ''; if (k.foreign && !k.transOk) return 'trans'; if (!k.pass) return 'pass'; if (k.mis && !k.nameOk) return 'name'; return '';
  }
  function facts(k) {
    if (!k || !k.conf) return ''; var E = function (d) { return fmt(d, 'en'); }, o = [];
    o.push('Today is ' + E(today(k)) + '. Certificate confirmed by the customer: ' + k.name + ', ' + (k.degree || 'degree') + ', ' + (k.uni || 'university') + (k.year ? ', ' + k.year : '') + '. Service: ' + (k.path === 'uae' ? 'degree from a UAE university (AED 50, 3 working days)' : 'degree from outside the UAE (AED 350 now, AED 50 later for the report, 18 working days)') + '.');
    if (k.pass) o.push('Passport received, name ' + k.pass + (k.mis ? (k.nameOk ? '; the different family name is proven by the uploaded paper' : '; it does not match the certificate') : '; it matches') + '.');
    if (k.no) {
      o.push('Request ' + k.no + ' was submitted in this chat on ' + E(k.on) + ', expected by ' + E(k.exp) + '.');
      var s = k.status;
      if (s === 'approved') o.push(k.eq ? 'Decision: approved. The ' + (k.path === 'uae' ? 'attestation' : 'recognition report') + ' ' + k.eq + ' is issued, it is on the screen to download, and any employer can check its number in this chat.' : 'Decision: approved, the university confirmed the degree. Only the AED 50 report fee is left: the button for it appears on the screen, then the report is ready at once.');
      else if (s === 'rejected') o.push('Decision: not approved. Reason: the university was not accredited by the authority in its country during the study period. Option: ask for a reconsideration with proof of accreditation, a colleague can help with it.');
      else if (s === 'paper' && !k.trscOk) o.push('Status: the Ministry needs one more paper, the academic transcript, to confirm the study period. It must arrive by ' + E(addWd(today(k), 7)) + ' (7 working days) or the request may be closed. The customer can upload it right here, the upload button appears on the screen.');
      else o.push('Status: ' + (k.trscOk ? 'the transcript was received, everything is complete and the Ministry is finishing the review' : k.status === 'review' ? 'a Ministry specialist is reviewing it now' : k.path === 'uae' ? 'the Ministry is reviewing it' : 'the verification partner is confirming the degree with the university') + '. It is on time and nothing is needed from the customer.');
    } else o.push('Nothing is submitted yet.');
    return o.join(' ');
  }
  function deskNote(ev) { var f = facts(st.k); return f || ev ? '[Document desk: ' + (f + ' ' + (ev ? ev : '')).replace(/[\[\]]/g, '').trim().slice(0, 1700) + '] ' : ''; }
  function card(c, d) { var h = { w: 'c', c: c, d: d || {}, l: cur }; st.hist.push(h); save(); view && view.add(h); return h; }
  function tell(ev) { send('', { ev: ev }); }

  /* Genesys: a short hidden chat runs the case actions inside the message flow, so no key is ever in this page */
  function gc(attrs, ms) {
    return new Promise(function (ok) {
      var w, tok = uid(), done = false, fin = function (v) { if (done) return; done = true; try { w.close(); } catch (e) {} ok(v); }; setTimeout(function () { fin(null); }, ms || 12000);
      try { w = new WebSocket(WS); } catch (e) { return fin(null); }
      w.onopen = function () { w.send(JSON.stringify({ action: 'configureSession', deploymentId: DEP, token: tok })); };
      w.onmessage = function (e) { var m; try { m = JSON.parse(e.data); } catch (x) { return; }
        if (m.class === 'SessionResponse' && m.code < 300) { var a = { lang: 'case', switched: '1' }; Object.keys(attrs).forEach(function (q) { a[q] = String(attrs[q] || '').slice(0, 280); }); w.send(JSON.stringify({ action: 'onMessage', token: tok, message: { type: 'Event', events: [{ eventType: 'Presence', presence: { type: 'Join' } }], channel: { metadata: { customAttributes: a } } } })); }
        var t = m.type === 'message' && m.body && m.body.direction === 'Outbound' && m.body.text || ''; if (/^(CASE|STATUS)\|/.test(t)) fin(t.split('|'));
      };
      w.onerror = function () { fin(null); };
    });
  }
  function checks(k) { return ['Certificate read and confirmed by the student.', k.foreign ? 'Legal translation received.' : '', k.pass ? 'Passport: ' + k.pass + '.' : '', k.mis ? (k.nameOk ? 'Family name differs, proven by the uploaded paper.' : 'Family name differs from the certificate (' + k.name + '), proof still missing.') : k.pass ? 'Names match.' : ''].filter(Boolean).join(' '); }
  function sync(k) {                                                                 // the employee's decision in Genesys wins over the presenter's time jump
    return gc({ op: 'status', request_no: k.no }, 6500).then(function (r) { var s = r && STAT[r[1]]; if (!s || s === k.status || s === 'review' && k.status || s === 'paper' && k.trscOk || k.eq) return; k.status = s; k.show = s; keep(k); save(); });
  }

  /* Reading: open libraries, loaded once, running in this browser. The file itself never leaves the page (only a colleague gets it, on hand-over). */
  var libs = {}; function lib(u) { return libs[u] = libs[u] || fetch(u).then(function (r) { return r.text(); }).then(function (src) { var m = { exports: {} }; new Function('module', 'exports', 'define', src).call(window, m, m.exports, undefined); return m.exports; }); }
  var wk = {}; function ocr(lang) { return wk[lang] = wk[lang] || lib('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js').then(function (T) { return (T.createWorker || window.Tesseract.createWorker)(lang.split('+'), 1); }); }
  function shrink(src, w, h, max, q) { var r = Math.min(1, max / Math.max(w, h)), c = document.createElement('canvas'); c.width = Math.round(w * r); c.height = Math.round(h * r); var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(src, 0, 0, c.width, c.height); return q ? c.toDataURL('image/jpeg', q) : c; }
  function toCanvas(f) {
    if (/pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)) return Promise.all([lib('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js'), f.arrayBuffer()]).then(function (a) { var P = a[0].getDocument ? a[0] : window.pdfjsLib; P.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'; return P.getDocument({ data: a[1] }).promise; }).then(function (p) { return p.getPage(1); }).then(function (g) { var v = g.getViewport({ scale: 1 }), s = 1700 / Math.max(v.width, v.height); v = g.getViewport({ scale: s }); var c = document.createElement('canvas'); c.width = v.width; c.height = v.height; return g.render({ canvasContext: c.getContext('2d'), viewport: v }).promise.then(function () { return c; }); });
    return createImageBitmap(f).then(function (b) { var big = Math.max(b.width, b.height), c = document.createElement('canvas'), r = big < 1300 ? 1300 / big : big > 2200 ? 2200 / big : 1; c.width = Math.round(b.width * r); c.height = Math.round(b.height * r); var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(b, 0, 0, c.width, c.height); return c; });
  }
  var busy = Promise.resolve();
  function takeFiles(list) { [].slice.call(list, 0, 5).forEach(function (f) { busy = busy.then(function () { return takeFile(f); }).catch(function (e) { console.warn('ist-mariam', e); view && view.typing(false); }); }); }
  function takeFile(f) {
    if (!/^image\/|pdf$/i.test(f.type) && !/\.(pdf|png|jpe?g|webp)$/i.test(f.name) || f.size > 2e7) { view.note(D[cur].type); return; }
    var h = card('doc', { n: f.name, s: 'reading' }), t0 = Date.now(), cv;
    return toCanvas(f).then(function (c) { cv = c; h.d.th = shrink(c, c.width, c.height, 260, .72); keepImg(f.name.replace(/\.\w+$/, ''), shrink(c, c.width, c.height, 1400, .82)); view.redo(h);
      if (st.ag) { agentImg(imgs().pop()); h.d.s = 'sent'; view.redo(h); save(); return null; }
      return ocr('eng').then(function (w) { return w.recognize(c); }).then(function (r) { var lat = (r.data.text.match(/[A-Za-z]{4,}/g) || []).length; if (r.data.confidence < 62 || lat < 8) return ocr('ara+eng').then(function (w) { return w.recognize(cv); }).then(function (q) { return q.data.confidence > r.data.confidence + 5 ? q : r; }); return r; });
    }).then(function (r) { if (!r) return; var d = docRead(r.data.text, r.data.confidence); return new Promise(function (go) { setTimeout(function () { h.d.s = d.type === 'unclear' ? 'bad' : 'read'; view.redo(h); save(); setTimeout(function () { route(d); go(); }, 450); }, Math.max(0, 1500 - (Date.now() - t0))); }); });
  }
  function route(d) {
    var k = st.k, nd = k ? need(k) : 'cert', L = D[cur];
    var ask = { cert: 'the graduation certificate', pass: 'the passport photo page', name: 'an official paper that proves the name change, such as the marriage certificate', trans: 'the legal translation of the certificate into Arabic or English', trsc: 'the academic transcript' }[nd || 'cert'];
    if (d.type === 'unclear') { tell('The file just uploaded cannot be read, the picture is not clear. NEXT: tell the customer kindly and ask for a clearer photo of ' + ask + ', the whole page in good light.'); if (!k || !k.conf) card('up', { n: 'cert' }); return; }
    if (d.type === 'report' && d.no) return checkReport(d.no, d.names);
    if (d.type === 'certificate' && (!k || !k.conf || k.no)) {
      if (k && k.no && nd === 'trsc') return tell('The uploaded file is a graduation certificate, but the missing paper is the academic transcript. NEXT: say so kindly and ask for the transcript.');
      st.k = { name: d.name, degree: d.degree, uni: d.uni, year: d.year, path: d.uae ? 'uae' : 'abroad', foreign: d.lang === 'other', at: Date.now() }; card('fields', {}); return;
    }
    if (d.type === 'transcript') {
      if (nd === 'trsc') { k.trscOk = 1; k.status = 'review'; keep(k); card('list'); return tell('The academic transcript has just been received and it matches the request. NEXT: thank the customer, say the request is moving again and nothing else is needed, and give the expected date.'); }
      return tell('The uploaded file is an academic transcript, not ' + ask + '. NEXT: say what it is, explain simply what is needed instead, and ask for it.');
    }
    if (d.type === 'passport' && k && k.conf && nd === 'pass') {
      k.pass = d.name; k.mis = !sameName(k.name, d.name); if (!d.name) { k.pass = k.name; k.mis = false; } card('list');
      if (k.mis) return tell('The passport is clear, but the name is different: the certificate says "' + k.name + '" and the passport says "' + k.pass + '". This would delay the request later. NEXT: tell the customer what you noticed, kindly and without suspicion, that it is easy to fix, and ask for one official paper that proves the name change, such as a marriage certificate, uploaded right here.');
      return ready('The passport is clear and the name matches the certificate.');
    }
    if (d.type === 'namechange' && k && nd === 'name') {
      var w = nameParts(d.names), hit = function (s) { return nameParts(s).every(function (x) { return w.some(function (y) { return near(x, y); }); }); };
      if (!hit(k.name) || !hit(k.pass)) return tell('The uploaded paper does not show both names (' + k.name + ' and ' + k.pass + '). NEXT: explain that kindly and ask for a paper that shows the old and the new name.');
      k.nameOk = 1; card('list'); return ready('The uploaded paper proves the name change: it shows both names.');
    }
    if (d.type === 'translation' && k && nd === 'trans') { k.transOk = 1; var g = d.degree.replace(/^(qualification|degree)\s+/i, ''); if (g) k.degree = g; card('list'); return tell('The legal translation is received and matches the certificate. NEXT: say that is done and ask for the passport photo page.'); }
    if (!k || !k.conf) { tell('The uploaded file looks like ' + ({ passport: 'a passport', namechange: 'a marriage or name change paper', translation: 'a translation' }[d.type] || 'something that is not a certificate') + '. The request starts with the graduation certificate. NEXT: say that lightly and ask for the certificate first.'); return card('up', { n: 'cert' }); }
    if (!nd) return tell('Another file was uploaded but nothing is missing. NEXT: thank the customer and say the file is complete without it.');
    tell('The uploaded file is not what is needed. NEXT: say so kindly and ask for ' + ask + '.');
  }
  function ready(lead) { tell(lead + ' All papers are complete and checked. NEXT: say everything is ready with no missing papers, and ask the customer to look at the summary on the screen and press the button to pay and submit.'); }
  function confirmCert() {
    var k = st.k; k.conf = 1; card('list'); var n = need(k);
    if (!n) return send(D[cur].okMsg, { ev: 'The certificate is from a UAE university, so no other paper is needed. NEXT: react to the achievement in a few words, say this is the quick one, and ask the customer to press the button to pay AED 50 and submit.' });
    if (n === 'trans') return send(D[cur].okMsg, { ev: 'The certificate is not in Arabic or English. NEXT: react to the achievement in a few words, then explain that a legal translation into Arabic or English is needed, and ask to upload it here.' });
    send(D[cur].okMsg, { ev: 'NEXT: react to the achievement in a few words, then ask for the clear photo page of the passport, uploaded right here.' });
  }
  function submitReq() {
    var k = st.k; k.no = (k.path === 'uae' ? 'ATT-' : 'REC-') + new Date().getFullYear() + '-' + rnd(5); k.on = Date.now(); k.exp = +addWd(new Date(), days(k)); k.status = ''; keep(k); save(); card('done', { no: k.no });
    gc({ op: 'create', request_no: k.no, applicant: k.pass || k.name, service: k.path, qualification: k.degree, university: k.uni, grad_year: k.year, checks: checks(k) }, 20000).then(function (r) { if (r && r[1]) { k.ref = r[1]; keep(k); save(); } });
    send(D[cur].payMsg, { ev: 'The payment went through and the request was submitted this minute. NEXT: be happy for the customer, give the request number and the expected date, and say they can come back to this chat any time to ask about it.' });
  }
  function issue() { var k = st.k; k.eq = 'EQ-' + today(k).getFullYear() + '-' + rnd(6); k.iss = +today(k); keep(k); save(); }
  function payReport() { issue(); st.k.rs = 1; card('report', { no: st.k.eq }); send(D[cur].pay50Msg, { ev: 'The AED 50 was paid and the report was issued this minute. NEXT: congratulate the customer warmly, say the report is on the screen to download, and mention that employers can check its number here.' }); }
  function jump(to) {
    var k = st.k && st.k.no ? st.k : recs().pop(); if (!k) return view.note(cur === 'ar' ? 'قدّم طلباً أولاً' : 'Submit a request first'); st.k = k; if (k.eq) return;
    if (to === 'paper') { k.now = +addWd(new Date(k.on), k.path === 'uae' ? 1 : 6); k.status = 'paper'; k.trscOk = 0; } else { k.now = +(k.path === 'uae' ? addWd(new Date(k.on), 2) : addWd(new Date(k.on), 16)); k.status = to; }
    k.show = to; keep(k); card('time', { t: k.now });
  }
  function afterReply() { var k = st.k; if (!k || !k.show) return; var s = k.show; k.show = ''; if (s === 'paper') card('list'); if (s === 'approved' && !k.eq) { card('pay50'); } if (s === 'approved' && k.eq && !k.rs) { k.rs = 1; keep(k); card('report', { no: k.eq }); } save(); }
  function checkReport(no, text) {
    var k = recs().filter(function (x) { return x.eq === no; })[0];
    if (!k) return tell('A recognition report with the number ' + no + ' was uploaded to be checked. NEXT: check this number with verify_recognition_certificate and give the result.');
    var nm = k.pass || k.name, bad = false; if (text) { var w = nameParts(text); bad = !nameParts(nm).every(function (x) { return w.some(function (y) { return near(x, y); }); }); }
    card('verify', { ok: !bad, no: no, name: nm, degree: k.degree, uni: k.uni, iss: k.iss }); var o = st.k; st.k = null;
    tell(bad ? 'The number ' + no + ' exists in the Ministry record, but the name on the uploaded paper is not the name in the record. NEXT: say clearly that this paper does not match the Ministry record and should not be relied on, without accusing anyone, and give info@mohesr.gov.ae.' : 'Ministry record for ' + no + ': genuine and valid. Holder ' + nm + ', ' + k.degree + ', ' + k.uni + ', issued ' + fmt(k.iss, 'en') + '. NEXT: confirm it in one or two sentences.'); st.k = o;
  }

  /* A colleague in Genesys: same window, the summary and the documents go along */
  var ag = null;
  function agentSummary() {
    var k = st.k, ask = st.hist.filter(function (h) { return h.w === 'u' && h.t; }).slice(-4).map(function (h) { return h.t.slice(0, 120); }).join(' / ');
    return ['📋 Summary from Mariam', k && k.conf ? 'Student: ' + (k.pass || k.name) : '', k && k.conf ? 'Certificate: ' + [k.degree, k.uni, k.year].filter(Boolean).join(', ') : '', k && k.no ? 'Request: ' + k.no + (k.ref ? ' (case ' + k.ref + ')' : '') : k && k.conf ? 'Request: not submitted yet' : '', k && k.pass ? 'Checks: ' + checks(k) : '', 'Last messages: ' + (ask || '-')].filter(Boolean).join('\n').slice(0, 1200);
  }
  function startAgent() {
    if (st.ag) return; st.ag = { tok: uid(), on: 0 }; card('agent'); agentGo();
  }
  function agentGo() {
    var A = st.ag, w = new WebSocket(WS); ag = { ws: w, up: false, q: [], files: {} };
    var raw = function (m) { w.send(JSON.stringify({ action: 'onMessage', token: A.tok, message: m })); };
    ag.text = function (t) { var m = { type: 'Text', text: t }; if (ag.up) raw(m); else ag.q.push(m); };
    ag.img = function (im) { var id = uid(), go = function () { ag.files[id] = im; w.send(JSON.stringify({ action: 'onAttachment', attachmentId: id, fileName: im.n.replace(/[^\w \-]/g, '') + '.jpg', fileType: 'image/jpeg', fileSize: atob(im.d.split(',')[1]).length, errorsAsJson: true, token: A.tok })); }; if (ag.up) go(); else ag.q.push(go); };
    w.onopen = function () { w.send(JSON.stringify({ action: 'configureSession', deploymentId: DEP, token: A.tok })); };
    w.onmessage = function (e) { var m; try { m = JSON.parse(e.data); } catch (x) { return; } var b = m.body || {}; if (m.code >= 400) console.warn('ist-mariam agent', m.code, JSON.stringify(m.body).slice(0, 300));
      if (m.class === 'SessionResponse' && m.code < 300) {
        if (!A.on) { var k = st.k || {}, c = function (x) { return String(x || '').slice(0, 250); };
          A.on = 1; raw({ type: 'Event', events: [{ eventType: 'Presence', presence: { type: 'Join' } }], channel: { metadata: { customAttributes: { lang: 'agent', switched: '1', applicant: c(k.pass || k.name), request_no: c(k.no), qualification: c(k.degree), university: c(k.uni), checks: c(k.conf ? checks(k) : ''), summary: c(agentSummary().replace(/\n/g, ' | ')) } } } });
          setTimeout(function () { ag.up = true; ag.text(agentSummary()); imgs().forEach(function (i) { ag.img(i); }); flush(); }, 1500); save(); }
        else { ag.up = true; flush(); }
        return;
      }
      if (m.class === 'PresignedUrlResponse' && b.url) { var f = ag.files[b.attachmentId]; if (f) fetch(f.d).then(function (r) { return r.blob(); }).then(function (bl) { return fetch(b.url, { method: 'PUT', headers: b.headers || {}, body: bl }); }).catch(function (x) { console.warn('ist-mariam upload', x); }); return; }
      if (m.class === 'UploadSuccessEvent' && ag.files[b.attachmentId]) { delete ag.files[b.attachmentId]; raw({ type: 'Text', text: ' ', content: [{ contentType: 'Attachment', attachment: { id: b.attachmentId } }] }); return; }
      if (m.type !== 'message' || b.direction !== 'Outbound') return;
      if (b.type === 'Event') { (b.events || []).forEach(function (v) { if (v.eventType === 'Typing') view.typing(true); if (v.presence && v.presence.type === 'Disconnect') endAgent(true); }); return; }
      var fr = b.channel && b.channel.from && b.channel.from.nickname; if (!b.text) return; A.live = 1; view.agentOn(); var h = { w: 'a', t: b.text, l: cur, n: fr || '' }; st.hist.push(h); save(); view.add(h);
    };
    w.onclose = function () { if (st.ag === A && ag && ag.ws === w) setTimeout(agentGo, 1200); };
    function flush() { while (ag.q.length) { var x = ag.q.shift(); if (typeof x === 'function') x(); else raw(x); } }
  }
  function agentImg(i) { if (ag) ag.img(i); }
  function endAgent(byThem) { var a = ag, A = st.ag; st.ag = null; ag = null; save(); if (a) { try { if (!byThem) a.ws.send(JSON.stringify({ action: 'onMessage', token: A.tok, message: { type: 'Event', events: [{ eventType: 'Presence', presence: { type: 'Clear' } }] } })); } catch (e) {} setTimeout(function () { try { a.ws.close(); } catch (e) {} }, 800); } view.typing(false); view.agentOff(); view.note(D[cur].agEnd); }

  /* 3. The launcher */
  var ORB = '<svg viewBox="0 0 100 100" class="spark"><path d="M50 10C53 35 65 47 90 50C65 53 53 65 50 90C47 65 35 53 10 50C35 47 47 35 50 10Z" fill="#FFF8E6"/><path d="M79 16C80 23 83 26 90 27C83 28 80 31 79 38C78 31 75 28 68 27C75 26 78 23 79 16Z" fill="#FFF8E6" opacity=".9"/><circle cx="23" cy="77" r="4" fill="#FFF8E6" opacity=".85"/></svg>';
  function ui() {
    var host = document.createElement('div'); host.id = 'ist-mariam'; host.setAttribute('data-v', '3');
    var oldN = 0, oldT = setInterval(function () {                                 // the first version of this script may still be installed: only this window stays
      [].forEach.call(document.querySelectorAll('#ist-mariam:not([data-v])'), function (o) { o.remove(); }); if (++oldN > 120) clearInterval(oldT); }, 500);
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
      '.hide{display:none!important}.panel{position:relative}.panel:not(.chat) .clip{display:none}' +
      '.ask .clip{background:transparent;color:' + BRONZE + ';box-shadow:none;width:38px}.ask .clip:hover{background:#FBF1D9}.ask .clip svg{width:21px;height:21px;display:block;margin:auto}' +
      '.kc{align-self:stretch;flex:none;background:#fff;border:1px solid #E7D9B8;border-radius:18px;padding:14px 15px;font-size:14px;line-height:1.6;color:#2B2416;animation:pop .35s ease-out;box-shadow:0 6px 18px rgba(120,90,30,.08)}.kc h4{font-size:14.5px;font-weight:700;margin-bottom:9px}.kc small{font-size:12.5px;color:#7E6B45}' +
      '.kc .row{display:flex;align-items:center;gap:10px;padding:7px 0;border-top:1px solid #F3EBD8}.kc .row:first-of-type{border-top:0}.kc .row>span:nth-child(2){flex:1;font-weight:600}.ck{width:22px;height:22px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;background:#F3E9CF;color:#8A6A2A}.ck.y{background:#1E8E5A;color:#fff}.tg{font-size:12.5px;font-weight:700;color:#1E7A4E}.tg.n{color:#9A5B00}' +
      '.kb{display:block;width:100%;border:0;border-radius:14px;padding:12px 14px;margin-top:11px;font-size:14.5px;font-weight:700;color:#fff;cursor:pointer;background:linear-gradient(135deg,' + BRONZE + ',#7A5F1F);min-height:46px;text-align:center;text-decoration:none}.kb:hover{filter:brightness(1.08)}.kb[disabled]{opacity:.65;cursor:default}.kb.l{background:#fff;color:#6E5520;border:1.5px solid #E0CD9C}' +
      '.dz{display:flex;flex-direction:column;align-items:center;gap:5px;width:100%;border:2px dashed #D9C28C;border-radius:16px;background:#FFFBF1;padding:17px 14px;cursor:pointer;text-align:center;color:#4A3812;font-size:14.5px;font-weight:700;transition:background .15s}.dz:hover,.panel.drag .dz{background:#FBF1D9}.dz svg{width:28px;height:28px;color:' + BRONZE + '}.dz small{font-weight:400}.kc .dz{margin-top:10px}' +
      '.doc{align-self:flex-end;flex:none;width:216px;background:#fff;border:1px solid #E7D9B8;border-radius:16px;overflow:hidden;animation:pop .3s ease-out}.doc .im{position:relative;height:138px;background:#F4EDDC center/cover no-repeat;overflow:hidden}.doc.reading .im::after{content:"";position:absolute;inset-inline:0;top:0;height:34px;background:linear-gradient(transparent,rgba(201,165,90,.65));border-bottom:2px solid #C9A55A;animation:scan 1.3s ease-in-out infinite alternate}@keyframes scan{to{transform:translateY(104px)}}.doc p{padding:8px 12px 0;font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;direction:ltr}.doc i{display:block;padding:1px 12px 9px;font-style:normal;font-size:12.5px;color:#7E6B45}.doc.read i,.doc.sent i{color:#1E7A4E;font-weight:700}.doc.bad i{color:#A33A1E;font-weight:700}' +
      '.fl{display:block;margin-top:8px}.fl span{display:block;font-size:12.5px;color:#7E6B45}.fl input,.fl select{width:100%;border:1px solid #E5D7B6;border-radius:11px;padding:8px 11px;font-size:14px;font-weight:600;color:#2B2416;background:#FFFDF8;min-height:40px}.fl input:focus,.fl select:focus{outline:2px solid ' + GOLD + '}' +
      '.big{font-size:21px;font-weight:800;color:#5B4313;direction:ltr;letter-spacing:.4px;margin:2px 0 8px}[dir=rtl] .big{text-align:right}.tl{display:flex;margin-top:12px}.tl div{flex:1;text-align:center;font-size:12px;line-height:1.4;color:#7E6B45;position:relative;padding-top:24px}.tl div::before{content:"";position:absolute;top:4px;left:50%;margin-left:-7px;width:14px;height:14px;border-radius:50%;background:#EADFC6;z-index:1}.tl div::after{content:"";position:absolute;top:10px;inset-inline-start:-50%;width:100%;height:2px;background:#EADFC6}.tl div:first-child::after{display:none}.tl div.y{color:#1E7A4E;font-weight:700}.tl div.y::before{background:#1E8E5A}.tl div.y::after{background:#1E8E5A}' +
      '.tm{align-self:stretch;flex:none;display:flex;align-items:center;gap:10px;font-size:13px;font-weight:700;color:#7A5C22;padding:8px 4px}.tm::before,.tm::after{content:"";flex:1;height:1px;background:#DCCB9F}.rp{display:block;width:100%;border:1px solid #E7D9B8;border-radius:12px}' +
      '.bb.ag{background:#EEF4FB;border-color:#CFDDEE}.bb.ag b.an{display:block;font-size:12.5px;color:#2C5282}.mn{position:absolute;bottom:44px;inset-inline:14px;background:#2A1F0C;color:#FFF6E0;border-radius:18px;padding:12px;z-index:5;box-shadow:0 18px 44px rgba(30,20,5,.45);display:grid;grid-template-columns:1fr 1fr;gap:7px}.mn b{grid-column:1/-1;font-size:12.5px;opacity:.75;padding:3px 4px 0}.mn button{border:1px solid rgba(255,235,190,.25);background:rgba(255,255,255,.07);color:inherit;border-radius:12px;padding:9px 10px;font-size:13px;font-weight:600;cursor:pointer;text-align:start}.mn button:hover{background:rgba(255,255,255,.18)}.ft i{cursor:default}' +
      '</style>' +
      '<div class="wrap" id="wrap">' +
      '<div class="panel hide" id="panel"><div class="hd"><div class="blob a"></div><div class="blob b"></div><div class="dots"></div>' +
      '<button class="lang" id="lang"></button><button class="x" id="x" aria-label="Close">✕</button>' +
      '<div class="top"><div class="mini"><span class="talk"></span><span class="talk b"></span><span class="ring"></span><span class="core"></span>' + ORB + '</div>' +
      '<div><div class="nm" id="nm"></div><div class="rl" id="rl"></div><div class="live"><i></i><span id="lv"></span></div></div></div></div>' +
      '<div class="bd" id="bd"><div class="log" id="log" role="log" aria-live="polite"></div><div class="msg" id="hi"></div><div class="chips" id="chips"></div>' +
      '<form class="ask" id="ask"><input id="file" type="file" accept="image/*,application/pdf" multiple hidden><button type="button" class="clip" id="clip" aria-label="Upload a document"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.9-8.9a3.7 3.7 0 0 1 5.2 5.2l-8.9 8.9a1.8 1.8 0 0 1-2.6-2.6l8.2-8.2"/></svg></button><input id="q" autocomplete="off"><button type="submit" aria-label="Send">➤</button></form>' +
      '<div class="ft"><i id="dot"></i><span id="ft"></span><i></i></div></div></div>' +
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
      typing(false); if (h.w === 'c') { kard(h); down(); return; } if (h.t) { var e = mk('div', 'bb' + (h.w === 'u' ? ' u' : h.w === 'a' ? ' ag' : '')); if (h.w === 'a') e.appendChild(mk('b', 'an', h.n || D[h.l].agName)); e.dir = langOf(h.t) ? T[langOf(h.t)].dir : T[h.l].dir; rich(e, h.t); log.appendChild(e); }
      if (h.o) {
        var stars = h.o.length === 5 && h.o.every(function (o) { return /^[1-5]$/.test(o[1]); }), q = mk('div', 'qr' + (stars ? ' s' : ''));
        h.o.forEach(function (o, i) { var b = mk('button', '', stars ? '★' : o[0]); b.type = 'button'; if (stars) { b.setAttribute('aria-label', o[1] + ' / 5'); var lit = function (n) { [].forEach.call(q.children, function (c, j) { c.classList.toggle('on', j <= n); }); }; b.onmouseenter = function () { if (!q.done) lit(i); }; b.onfocus = b.onmouseenter; }
          b.onclick = function () { if (q.done) return; q.done = 1; if (stars) lit(i); [].forEach.call(q.children, function (c) { if (!stars && c !== b) c.remove(); c.disabled = true; }); pick(h, o); }; q.appendChild(b); });
        if (stars) q.dir = 'ltr'; log.appendChild(q);
      }
      down();
    }
    var UPI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4m0 0L7 9m5-5l5 5M4 16v3a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-3"/></svg>';
    function dz(n, l) { var b = mk('button', 'dz'); b.type = 'button'; b.innerHTML = UPI; b.appendChild(mk('span', '', D[l].up[n])); b.appendChild(mk('small', '', D[l].upS)); b.onclick = function () { $('file').click(); }; return b; }
    function btn(t, f, c) { var b = mk('button', 'kb' + (c || ''), t); b.type = 'button'; b.onclick = function () { b.disabled = true; f(b); }; return b; }
    function only(sel) { [].forEach.call(log.querySelectorAll(sel), function (x) { x.remove(); }); }
    function rowOf(box, ok, t, tag) { var r = mk('div', 'row'); r.appendChild(mk('span', 'ck' + (ok ? ' y' : ''), ok ? '✓' : '!')); r.appendChild(mk('span', '', t)); r.appendChild(mk('span', 'tg' + (ok ? '' : ' n'), tag)); box.appendChild(r); }
    function kard(h, at) {
      var L = D[h.l], k = st.k, d = h.d, e = mk('div', 'kc k-' + h.c); e.dir = T[h.l].dir;
      if (h.c === 'up') { only('.k-up'); if (k && k.conf && !k.no) return; e.className = 'k-up'; e.style.cssText = 'align-self:stretch;flex:none'; e.appendChild(dz(d.n, h.l)); }
      else if (h.c === 'doc') { e.className = 'doc ' + d.s; var im = mk('div', 'im'); if (d.th) im.style.backgroundImage = 'url(' + d.th + ')'; e.appendChild(im); e.appendChild(mk('p', '', d.n)); e.appendChild(mk('i', '', L[d.s] || '')); only('.k-up'); }
      else if (h.c === 'fields') {
        if (!k) return; only('.k-up'); e.appendChild(mk('h4', '', L.got)); var I = {};
        ['name', 'degree', 'uni', 'year', 'path'].forEach(function (f) { var w = mk('label', 'fl'), i; w.appendChild(mk('span', '', L.f[f])); if (f === 'path') { i = mk('select'); [['abroad', L.out], ['uae', L.ins]].forEach(function (o) { var p = mk('option', '', o[1]); p.value = o[0]; i.appendChild(p); }); } else { i = mk('input'); i.dir = 'auto'; } i.value = d[f] || k[f] || ''; i.addEventListener('keydown', function (x) { x.stopPropagation(); }); if (d.ok) i.disabled = true; I[f] = i; w.appendChild(i); e.appendChild(w); });
        if (d.ok) e.appendChild(mk('small', '', '✓ ' + L.okd)); else e.appendChild(btn(L.yes, function (b) { Object.keys(I).forEach(function (f) { k[f] = d[f] = I[f].value.trim(); I[f].disabled = true; }); if (k.path === 'uae') k.foreign = false; d.ok = 1; b.replaceWith(mk('small', '', '✓ ' + L.okd)); save(); confirmCert(); }));
      }
      else if (h.c === 'list') {
        if (!k || !k.conf) return; only('.k-list'); only('.k-up'); var n = need(k); e.appendChild(mk('h4', '', L.req + (k.no ? ' ' : '')));
        rowOf(e, true, L.cert, L.ok); if (k.foreign) rowOf(e, k.transOk, L.trans, k.transOk ? L.ok : L.need);
        if (k.path !== 'uae') { rowOf(e, k.pass, L.pass, k.pass ? L.ok : L.need); if (k.mis) rowOf(e, k.nameOk, L.name, k.nameOk ? L.ok : L.need); }
        if (k.status === 'paper' || k.trscOk) rowOf(e, k.trscOk, L.trsc, k.trscOk ? L.ok : L.need);
        if (n) e.appendChild(dz(n, h.l));
        else if (!k.no) { var m = mk('div', 'row'); m.appendChild(mk('span', '', L.fee)); m.appendChild(mk('span')); m.appendChild(mk('b', '', (k.path === 'uae' ? 50 : 350) + ' ' + L.aed)); e.appendChild(m);
          var m2 = mk('div', 'row'); m2.appendChild(mk('span', '', L.time)); m2.appendChild(mk('span')); m2.appendChild(mk('b', '', days(k) + ' ' + (days(k) < 11 ? L.wd3 : L.wd))); e.appendChild(m2);
          e.appendChild(btn(L.pay, function (b) { b.textContent = L.paying; setTimeout(function () { only('.k-list'); submitReq(); }, 1300); })); e.appendChild(mk('small', '', L.smp)); }
      }
      else if (h.c === 'done') { k = k && k.no === d.no ? k : recs().filter(function (x) { return x.no === d.no; })[0] || {}; e.appendChild(mk('h4', '', '✅ ' + L.done)); e.appendChild(mk('small', '', L.num)); e.appendChild(mk('div', 'big', d.no)); e.appendChild(mk('small', '', L.exp + ' ' + fmt(k.exp || Date.now(), h.l))); var tl = mk('div', 'tl'); (k.path === 'uae' ? L.st2 : L.st).forEach(function (x, i) { tl.appendChild(mk('div', i ? '' : 'y', x)); }); e.appendChild(tl); }
      else if (h.c === 'time') { e.className = 'tm'; e.textContent = L.later + ' · ' + fmt(d.t, h.l); }
      else if (h.c === 'pay50') { if (k && k.eq) return; e.appendChild(mk('small', '', L.smp)); e.appendChild(btn(L.pay50, function (b) { b.textContent = L.paying; setTimeout(function () { e.remove(); payReport(); }, 1100); })); }
      else if (h.c === 'report') { k = recs().filter(function (x) { return x.eq === d.no; })[0]; if (!k) return; e.appendChild(mk('h4', '', '🎓 ' + (k.path === 'uae' ? L.repU : L.rep))); var url = report(k), i2 = mk('img', 'rp'); i2.src = url; i2.alt = d.no; i2.onload = down; e.appendChild(i2); e.appendChild(mk('small', '', L.repN)); e.appendChild(mk('div', 'big', d.no)); var a = mk('a', 'kb', L.dl); a.href = url; a.download = 'Sample recognition report ' + d.no + '.png'; e.appendChild(a); }
      else if (h.c === 'verify') { e.appendChild(mk('h4', '', (d.ok ? '✅ ' + L.valid : '⚠️ ' + L.invalid))); [[L.repN, d.no]].concat(d.ok ? [[L.f.name, d.name], [L.f.degree, d.degree], [L.f.uni, d.uni]] : []).forEach(function (x) { var r = mk('div', 'row'); r.appendChild(mk('small', '', x[0])); var v = mk('span', '', x[1]); v.style.textAlign = 'end'; r.appendChild(v); e.appendChild(r); }); }
      else if (h.c === 'agent') { if (!st.ag) return; only('.k-agent'); e.appendChild(mk('h4', '', L.ag)); e.appendChild(mk('small', '', L.agS)); e.appendChild(btn(L.back, function () { e.remove(); endAgent(false); }, ' l')); }
      if (at) at.replaceWith(e); else log.appendChild(e); h.el = null; els.set(h, e);
    }
    var els = new Map();
    function report(k) {
      var c = document.createElement('canvas'), g = c.getContext('2d'), y = 250; c.width = 1240; c.height = 860; g.fillStyle = '#FFFDF7'; g.fillRect(0, 0, 1240, 860); g.strokeStyle = '#B08A3E'; g.lineWidth = 5; g.strokeRect(24, 24, 1192, 812); g.lineWidth = 1; g.strokeRect(38, 38, 1164, 784);
      g.fillStyle = '#5B4313'; g.font = '700 44px Arial'; g.fillText(k.path === 'uae' ? 'Qualification Recognition (Attestation)' : 'Qualification Recognition Report', 90, 130); g.fillStyle = '#8A744A'; g.font = '24px Arial'; g.fillText('Prepared in the Mariam demo', 90, 172);
      [['Report number', k.eq], ['Name', k.pass || k.name], ['Qualification', k.degree], ['University', k.uni], ['Graduation year', k.year], ['Request number', k.no], ['Issue date', fmt(k.iss, 'en')], ['Result', 'Recognised']].forEach(function (r) { g.fillStyle = '#7E6B45'; g.font = '25px Arial'; g.fillText(r[0], 90, y); g.fillStyle = '#231B0B'; g.font = '700 29px Arial'; g.fillText(String(r[1] || '-').slice(0, 52), 400, y); y += 60; });
      g.fillStyle = '#A33333'; g.font = '700 22px Arial'; g.fillText('SAMPLE FOR DEMONSTRATION ONLY. NOT AN OFFICIAL DOCUMENT', 90, 785); return c.toDataURL('image/png');
    }
    function menu() {
      var o = panel.querySelector('.mn'); if (o) return o.remove(); var m = mk('div', 'mn'); m.dir = 'ltr';
      var b = function (t, f) { var x = mk('button', '', t); x.type = 'button'; x.onclick = function () { m.remove(); if (!chat) toChat(); f(); }; m.appendChild(x); };
      m.appendChild(mk('b', '', 'Presenter: move the time')); b('⏩ One more paper', function () { jump('paper'); }); b('⏩ Approved', function () { jump('approved'); }); b('⏩ Not approved', function () { jump('rejected'); });
      b('🧹 Clear requests', function () { try { localStorage.removeItem(RK); } catch (e) {} st.k = null; view.note('Requests cleared'); });
      m.appendChild(mk('b', '', 'Presenter: sample papers'));
      [['1-uk-degree', '🎓 UK degree'], ['2-passport-new-name', '🛂 Passport, new name'], ['3-marriage-certificate', '💍 Marriage certificate'], ['9-passport-same-name', '🛂 Passport, same name'], ['5-uae-degree', '🎓 UAE degree'], ['4-transcript', '📄 Transcript'], ['6-french-degree', '🎓 French degree'], ['7-legal-translation', '📄 Translation'], ['8-blurry', '🌫️ Blurry photo']].forEach(function (x) { b(x[1], function () { fetch(BASE + x[0] + '.png').then(function (r) { return r.blob(); }).then(function (l) { takeFiles([new File([l], x[0].replace(/^\d-/, '') + '.png', { type: 'image/png' })]); }); }); });
      panel.appendChild(m);
    }
    function hello() {
      var e = mk('div', 'bb'); var gl = st.gl || (st.gl = cur); e.dir = T[gl].dir; rich(e, T[gl].greet); log.appendChild(e);
      var c = mk('div', 'cards'); CARDS[gl].forEach(function (d) { var b = mk('button', 'card'); b.type = 'button'; var im = mk('img'); im.src = IMG + d[0]; im.alt = ''; b.appendChild(im); b.appendChild(mk('span', '', d[1])); b.onclick = function () { send(d[2]); }; c.appendChild(b); }); log.appendChild(c);
    }
    function toChat() { if (chat) return; chat = true; panel.classList.add('chat'); log.textContent = ''; hello(); st.hist.forEach(add); paint(); st.open = true; save(); }
    function showPanel(v) { open = v; panel.classList.toggle('hide', !v); $('ob').classList.toggle('hide', v && chat); if (v) { bubble.classList.add('hide'); $('badge').classList.add('hide'); sess(cur); ocr('eng').catch(function () {}); if (chat) down(); setTimeout(function () { $('q').focus(); }, 300); } else typeLoop(0); if (chat) { st.open = v; save(); } }
    function start(text) { toChat(); $('ob').classList.add('hide'); if (text) send(text); $('q').focus(); }
    view = { add: add, typing: typing, paint: paint, info: function (t) { typing(false); log.appendChild(mk('div', 'inf', t)); typing(true); down(); }, note: function (t) { log.appendChild(mk('div', 'inf', t)); down(); }, redo: function (h) { var o = els.get(h); if (o) { kard(h, o); down(); } }, agentOn: function () { $('nm').textContent = D[cur].agN; }, agentOff: function () { only('.k-agent'); paint(); } };
    paint();
    $('orb').onclick = function () { showPanel(!open); };
    $('pill').onclick = function () { showPanel(true); };
    $('x').onclick = function () { showPanel(false); };
    $('lang').onclick = function () { if (chat) { fresh(); log.textContent = ''; ty = null; hello(); $('q').focus(); return; } cur = cur === 'ar' ? 'en' : 'ar'; paint(); save(); sess(cur); };
    $('ask').onsubmit = function (e) { e.preventDefault(); var v = $('q').value.trim(); if (!v) return; $('q').value = ''; if (chat) send(v); else start(v); };
    $('clip').onclick = function () { $('file').click(); };
    $('file').onchange = function () { var f = [].slice.call(this.files); this.value = ''; if (!f.length) return; if (!chat) start(''); takeFiles(f); };
    ['dragover', 'dragenter'].forEach(function (n) { panel.addEventListener(n, function (e) { e.preventDefault(); panel.classList.add('drag'); }); });
    ['dragleave', 'drop'].forEach(function (n) { panel.addEventListener(n, function (e) { e.preventDefault(); if (n === 'drop' || e.target === panel) panel.classList.remove('drag'); if (n === 'drop' && e.dataTransfer.files.length) { if (!chat) start(''); takeFiles(e.dataTransfer.files); } }); });
    $('dot').onclick = menu; if (st.ag) agentGo();
    $('q').addEventListener('keydown', function (e) { e.stopPropagation(); });
    if (st.hist.length) { toChat(); if (st.S[cur]) sess(cur); if (sv && sv.open) showPanel(true); }
    setTimeout(function () { typeLoop(0); }, 1800);
  }
  var started = false;
  function go() { if (started) return; if (!document.head || !document.body) return setTimeout(go, 50); started = true; ui(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  setTimeout(go, 50);
})();
