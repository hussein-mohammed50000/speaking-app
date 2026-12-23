'use strict';
/* كلامي — تطبيق الكلام: نطق، تسجيل، تقييم، وحوارات */

const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const L = s => `<bdi dir="ltr" class="en">${esc(s)}</bdi>`;
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const APP_VER = '1';

/* ---------------- state ---------------- */
const K = 'spk.v1';
const defaults = () => ({ onb: false, level: 'B2', voice: 'Sulafat', slow: false, tab: 'today', drills: {}, dial: {}, hist: [], days: {}, sounds: {}, dlgFilter: '' });
let S;
try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(K) || '{}')); } catch (e) { S = defaults(); }
const save = () => { try { localStorage.setItem(K, JSON.stringify(S)); } catch (e) { } };
const gkey = () => localStorage.getItem('spk.key') || '';
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const lvIdx = l => Math.max(0, LEVELS.indexOf(l));
const ui = { drill: 'th', dlg: null, dlgIdx: 0, auto: true, freeIdx: 0, freeRes: null, busy: '', msg: '', lastBlob: null, lastUrl: null, tab: S.tab || 'today', settings: false };

/* ---------------- gemini core ---------------- */
const MODELS = ['gemini-3.5-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'];
const GWAIT = [0, 800, 2000, 4000];
async function gfetch(url, opts) {
  let last = 0;
  for (let i = 0; i < GWAIT.length; i++) {
    if (GWAIT[i]) await new Promise(res => setTimeout(res, GWAIT[i]));
    let r;
    try { r = await fetch(url, opts); } catch (e) { if (i >= 1) throw new Error('NET'); continue; }
    if (r.status === 500 || r.status === 502 || r.status === 503 || r.status === 504) { last = r.status; continue; }
    return r;
  }
  throw new Error(last ? 'BUSY' : 'NET');
}
async function gemini(prompt, system, audio, temp) {
  const key = gkey(); if (!key) throw new Error('NOKEY');
  const body = {
    contents: [{ role: 'user', parts: [{ text: prompt }].concat(audio ? [{ inline_data: { mime_type: 'audio/wav', data: audio } }] : []) }],
    generationConfig: { responseMimeType: 'application/json', temperature: typeof temp === 'number' ? temp : 0.35 }
  };
  if (system) body.systemInstruction = { parts: [{ text: system }] };
  let lastErr;
  for (const m of MODELS) {
    let r;
    try { r = await gfetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent', { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body) }); } catch (e) { if (e.message === 'BUSY') throw e; lastErr = e; continue; }
    if (r.status === 404) { lastErr = new Error('MODEL'); continue; }
    if (r.status === 400 || r.status === 403) { const j = await r.json().catch(() => ({})); throw new Error(/API key|API_KEY|permission|not valid/i.test(JSON.stringify(j)) ? 'BADKEY' : 'BAD:' + ((j.error && j.error.message) || r.status)); }
    if (r.status === 429) throw new Error('QUOTA');
    if (!r.ok) { lastErr = new Error('HTTP' + r.status); continue; }
    const j = await r.json();
    const txt = ((j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || []).filter(p => !p.thought && p.text).map(p => p.text).join('');
    const clean = txt.trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
    try { return JSON.parse(clean); } catch (e) { throw new Error('EMPTY'); }
  }
  throw lastErr || new Error('MODEL');
}
function aiErr(e) {
  const m = String((e && e.message) || e);
  try { console.warn('[ai]', m); } catch (x) { }
  const t = {
    NOKEY: 'حط مفتاح Gemini الأول من الإعدادات ⚙',
    BADKEY: 'المفتاح مش مقبول. انسخه كامل من Google AI Studio.',
    QUOTA: 'خلصت حصتك المجانية من جوجل. استنى شوية أو ارجع بكرة.',
    BUSY: 'جوجل مشغول دلوقتي وجربت أكتر من مرة. استنى دقيقة وجرب تاني.',
    NET: 'مفيش نت أو جوجل مش مفتوحة من الشبكة.',
    MODEL: 'الموديل مش متاح بالمفتاح ده حالياً.',
    EMPTY: 'الرد جه غير مفهوم. جرب تاني.',
    NOMIC: 'المتصفح مش واخد إذن الميكروفون. اسمح له من إعدادات الموقع.',
    NOSPEECH: 'مسمعتش صوت واضح. قرّب من الميكروفون وجرب تاني.',
    BADREC: 'مش عرفت أقرا التسجيل. جرب تسجل تاني.'
  }[m];
  if (t) return t;
  if (m.indexOf('HTTP') === 0) return 'جوجل مردتش صح دلوقتي. استنى دقيقة وجرب تاني.';
  if (m.indexOf('BAD:') === 0) return 'جوجل رفضت الطلب: ' + m.slice(4);
  return 'حصلت مشكلة. استنى دقيقة وجرب تاني.';
}

/* ---------------- tts ---------------- */
const TTS = ['gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts'];
const TTS_VOICES = [['Sulafat', 'دافي'], ['Achird', 'ودود'], ['Puck', 'شبابي'], ['Charon', 'هادي'], ['Orus', 'رصين']];
const TTS_STYLE = 'Clear, natural American English, friendly and conversational, like a young American coworker talking in a normal everyday voice. Not a narrator, no announcer tone. Natural linking, moderate pace so a learner can follow every word.';
const ttsVoice = () => (TTS_VOICES.some(v => v[0] === S.voice) ? S.voice : 'Sulafat');
let player = null; const audioCache = new Map();
function pcmToWav(pcm, rate) {
  const b = new ArrayBuffer(44 + pcm.byteLength), v = new DataView(b), w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + pcm.byteLength, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, pcm.byteLength, true);
  new Uint8Array(b, 44).set(new Uint8Array(pcm)); return b;
}
function ttsBlob(data, mimeType) {
  const bin = atob(data), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  if (u.length > 4 && String.fromCharCode(u[0], u[1], u[2], u[3]) === 'RIFF') return URL.createObjectURL(new Blob([u], { type: 'audio/wav' }));
  const rm = /rate=(\d+)/.exec(mimeType || ''); const rate = rm ? +rm[1] : 24000;
  return URL.createObjectURL(new Blob([pcmToWav(u.buffer, rate)], { type: 'audio/wav' }));
}
function ttsErr(r, j) {
  const s = JSON.stringify(j || {});
  if (r.status === 429 || /quota|RESOURCE_EXHAUSTED/i.test(s)) return 'QUOTA';
  if (r.status === 400 && /API key not valid|API_KEY_INVALID|invalid api key/i.test(s)) return 'BADKEY';
  return 'MODEL';
}
async function ttsIA(text, key, m) {
  const body = { model: m, input: [{ type: 'user_input', content: [{ type: 'text', text, annotations: [{ type: 'speech_metadata', style: TTS_STYLE }] }] }], response_format: { type: 'audio' }, generation_config: { speech_config: [{ voice: ttsVoice() }] } };
  const r = await gfetch('https://generativelanguage.googleapis.com/v1beta/interactions', { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body) });
  if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Error(ttsErr(r, j)); }
  const j = await r.json();
  let part = null;
  (j.steps || []).forEach(s => { ((s && s.content) || []).forEach(c => { if (c && c.data && String(c.type || 'audio').indexOf('audio') >= 0) part = c; }); });
  if (!part && j.output_audio && j.output_audio.data) part = j.output_audio;
  if (!part) throw new Error('EMPTY');
  return ttsBlob(part.data, part.mime_type || part.mimeType);
}
async function ttsGC(text, key, m) {
  const body = { contents: [{ parts: [{ text }] }], generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: ttsVoice() } } } } };
  const r = await gfetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent', { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body) });
  if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Error(ttsErr(r, j)); }
  const j = await r.json();
  const part = ((j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || []).find(p => p.inlineData);
  if (!part) throw new Error('EMPTY');
  return ttsBlob(part.inlineData.data, part.inlineData.mimeType);
}
async function geminiTTS(text) {
  const key = gkey(); if (!key) throw new Error('NOKEY');
  const stop = m => m === 'BUSY' || m === 'QUOTA' || m === 'BADKEY';
  let lastErr;
  for (const m of TTS) {
    try { return await ttsIA(text, key, m); } catch (e) { if (stop(e.message)) throw e; lastErr = e; }
    try { return await ttsGC(text, key, m); } catch (e) { if (stop(e.message)) throw e; lastErr = e; }
  }
  throw lastErr || new Error('MODEL');
}
function browserSpeak(text, rate) {
  if (!('speechSynthesis' in window)) return false;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US'; u.rate = rate || 0.95;
  const vs = speechSynthesis.getVoices().filter(x => /en-US|en_US/i.test(x.lang));
  const v = vs.find(x => /google/i.test(x.name)) || vs[0];
  if (v) u.voice = v;
  speechSynthesis.speak(u); return true;
}
function stopAudio() { if (player) { try { player.pause(); } catch (e) { } player = null; } try { speechSynthesis.cancel(); } catch (e) { } }
function say(text, slow) {
  stopAudio();
  const rate = slow ? 0.72 : 1;
  if (!gkey()) { browserSpeak(text, slow ? 0.7 : 0.95); return Promise.resolve(); }
  return (async () => {
    let url = audioCache.get(text);
    if (!url) { url = await geminiTTS(text); audioCache.set(text, url); }
    const a = new Audio(url); a.playbackRate = rate; player = a;
    await new Promise(res => { a.onended = res; a.onerror = res; a.play().catch(res); });
  })().catch(() => { browserSpeak(text, slow ? 0.7 : 0.95); });
}

/* ---------------- recording ---------------- */
let rec = null;
async function startRec() {
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
  catch (e) { throw new Error('NOMIC'); }
  const mt = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find(t => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t));
  let mr;
  try { mr = mt ? new MediaRecorder(stream, { mimeType: mt }) : new MediaRecorder(stream); }
  catch (e) { stream.getTracks().forEach(t => t.stop()); throw new Error('BADREC'); }
  const chunks = [];
  mr.ondataavailable = e => chunks.push(e.data);
  rec = { mr, chunks, stream, started: Date.now() };
  mr.start();
}
function stopRec() {
  return new Promise(res => {
    const r = rec; rec = null;
    if (!r) return res(null);
    r.mr.onstop = () => { r.stream.getTracks().forEach(t => t.stop()); res(new Blob(r.chunks, { type: r.mr.mimeType })); };
    try { r.mr.stop(); } catch (e) { res(null); }
  });
}
async function toWav16(blob) {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  let buf;
  try { buf = await ctx.decodeAudioData(await blob.arrayBuffer()); } catch (e) { ctx.close(); throw new Error('NOSPEECH'); }
  ctx.close();
  const off = new OfflineAudioContext(1, Math.ceil(buf.duration * 16000), 16000), src = off.createBufferSource();
  src.buffer = buf; src.connect(off.destination); src.start();
  const out = await off.startRendering(), f = out.getChannelData(0), pcm = new Int16Array(f.length);
  let peak = 0;
  for (let i = 0; i < f.length; i++) { const s = Math.max(-1, Math.min(1, f[i])); pcm[i] = s < 0 ? s * 0x8000 : s * 0x7fff; peak = Math.max(peak, Math.abs(s)); }
  return { wav: pcmToWav(pcm.buffer, 16000), sec: buf.duration, peak };
}
function b64(buf) { const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); }

/* ---------------- prompts ---------------- */
const ASSESS_SYS = 'You are an honest, kind American English pronunciation coach for an Egyptian Arabic speaker who wants a clear everyday American accent. You listen to a recording of the learner saying a target line. First transcribe EXACTLY what you hear, literally, even if it differs from the target; never auto-correct. Then compare with the target and score. Common Egyptian-speaker issues: th said as t/s/z/d, v as f/b, p as b, dropped final consonants, extra vowel before s-clusters, short and long vowels mixed up, flat stress and no linking. Never invent problems you cannot hear. If the recording is silent or unusable set score to 0 and level to "unclear". Write every tip, summary and praise in Egyptian Arabic colloquial; keep English words in English. Return only JSON.';
function assessPrompt(target, single) {
  return 'TARGET ' + (single ? 'WORD' : 'SENTENCE') + ': "' + target + '"\n' +
    'The learner recorded this. Return JSON with keys:\n' +
    '{"score": number 0-100 (how clearly an American listener would understand it as the target), ' +
    '"level": "great"|"good"|"needs_work"|"unclear", ' +
    '"heard": string (literal transcript of what you heard), ' +
    '"words": [{"w": target word, "ok": true|false}] (every word of the target in order, ok=false if it was missed or clearly mispronounced), ' +
    '"focus": [{"word": string, "sound": string (the sound problem, e.g. "th", "v", "p", "r", "final t", "vowel"), "tip": short Egyptian Arabic tip on how to fix it}] (max 3, only real problems), ' +
    '"good": one short Egyptian Arabic sentence about something he did well, ' +
    '"summary": one short Egyptian Arabic sentence overall}';
}
const FREE_SYS = 'You are a friendly American English speaking coach for an Egyptian Arabic speaker (customer-service worker, level B1-B2). You hear him speaking freely about a topic. Be honest but encouraging. Write all explanations in Egyptian Arabic colloquial; English examples stay English. Return only JSON.';
function freePrompt(topic) {
  return 'He was asked to speak about: "' + topic + '".\nReturn JSON with keys:\n' +
    '{"score": number 0-100 (clarity and fluency for a listener), ' +
    '"transcript": string (what he said, cleaned up lightly but keep his words), ' +
    '"fixes": [{"said": string (his phrase), "better": string (a more natural American way), "why": short Egyptian Arabic reason}] (max 3, the most useful ones), ' +
    '"next": [string, string] (two short follow-up questions in English to keep him talking), ' +
    '"praise": one short Egyptian Arabic sentence about what worked}';
}

/* ---------------- assessment ---------------- */
async function assessAudio(blob, kind, meta) {
  const { wav, sec, peak } = await toWav16(blob);
  if (peak < 0.015 || sec < 0.5) throw new Error('NOSPEECH');
  if (sec > 90) throw new Error('BAD:التسجيل طويل. سجل أقصر من ٩٠ ثانية.');
  if (!gkey()) throw new Error('NOKEY');
  let j;
  if (kind === 'free') j = await gemini(freePrompt(meta.topic), FREE_SYS, b64(wav), 0.4);
  else j = await gemini(assessPrompt(meta.target, meta.single), ASSESS_SYS, b64(wav), 0.2);
  j.score = clamp(Math.round(Number(j.score) || 0), 0, 100);
  const d = S.days[today()] || (S.days[today()] = { n: 0, sum: 0, steps: {} });
  d.n++; d.sum += j.score;
  if (kind === 'drill') { d.steps.drill = 1; const g = S.drills[meta.group] || (S.drills[meta.group] = { n: 0, sum: 0, done: {} }); g.n++; g.sum += j.score; if (meta.lineId != null) g.done[meta.lineId] = Math.max(g.done[meta.lineId] || 0, j.score); }
  if (kind === 'dial') { d.steps.dial = 1; const dd = S.dial[meta.dlg] || (S.dial[meta.dlg] = { done: {}, best: 0 }); dd.done[meta.idx] = Math.max(dd.done[meta.idx] || 0, j.score); dd.best = Math.max(dd.best || 0, j.score); }
  if (kind === 'free') { d.steps.free = 1; }
  (Array.isArray(j.focus) ? j.focus : []).forEach(f => { const p = String(f.sound || '').toLowerCase().trim().slice(0, 14); if (p) { const x = S.sounds[p] || { n: 0 }; x.n++; S.sounds[p] = x; } });
  S.hist.push({ t: Date.now(), k: kind, id: meta.id || meta.dlg || meta.group || '', score: j.score });
  if (S.hist.length > 600) S.hist = S.hist.slice(-600);
  save();
  return j;
}

/* ---------------- shared html ---------------- */
function scoreCls(n) { return n >= 85 ? 'good' : n >= 70 ? 'mid' : 'bad'; }
function scoreWord(n) { return n >= 85 ? 'ممتاز' : n >= 70 ? 'كويس' : n >= 50 ? 'محتاج شغل' : 'لسه بدري'; }
function wordsHtml(target, j) {
  const ws = Array.isArray(j.words) && j.words.length ? j.words : target.split(/\s+/).map(w => ({ w, ok: true }));
  return ws.map(x => `<span class="w ${x.ok === false ? 'bad' : 'ok'}">${esc(x.w)}</span>`).join(' ');
}
function assessHtml(j) {
  const foc = (Array.isArray(j.focus) ? j.focus : []).slice(0, 3);
  return `<div class="assess">
    <div class="scoreline"><span class="sc ${scoreCls(j.score)}">${j.score}</span><span class="scwhy">${scoreWord(j.score)}</span></div>
    ${j.good ? `<div class="good">${esc(j.good)}</div>` : ''}
    <div class="heard"><b>اللي سمعته:</b> <bdi dir="ltr">${esc(j.heard || '—')}</bdi></div>
    ${foc.length ? '<div class="foc">' + foc.map(f => `<div class="fi"><bdi dir="ltr" class="fw">${esc(f.word || '')}</bdi>${f.sound ? ` <span class="snd">${esc(f.sound)}</span>` : ''}<div>${esc(f.tip || '')}</div></div>`).join('') + '</div>' : ''}
    ${j.summary ? `<div class="mut">${esc(j.summary)}</div>` : ''}
    <div class="mut tiny">تقدير من Gemini بيسمع تسجيلك — مش درجة رسمية وممكن يغلط. التسجيل بيتبعت لجوجل.</div>
  </div>`;
}
function freeHtml(j) {
  const fx = (Array.isArray(j.fixes) ? j.fixes : []).slice(0, 3);
  const nx = (Array.isArray(j.next) ? j.next : []).slice(0, 2);
  return `<div class="assess">
    <div class="scoreline"><span class="sc ${scoreCls(j.score)}">${j.score}</span><span class="scwhy">${scoreWord(j.score)}</span></div>
    ${j.praise ? `<div class="good">${esc(j.praise)}</div>` : ''}
    ${j.transcript ? `<div class="heard"><b>اللي قلته:</b><br><bdi dir="ltr">${esc(j.transcript)}</bdi></div>` : ''}
    ${fx.length ? '<div class="foc">' + fx.map(f => `<div class="fi"><div class="said" dir="ltr">${esc(f.said || '')}</div><div class="better" dir="ltr">${esc(f.better || '')}</div><div class="mut">${esc(f.why || '')}</div></div>`).join('') + '</div>' : ''}
    ${nx.length ? '<div class="note"><b>كمّل كلامك:</b><br>' + nx.map(q => `<bdi dir="ltr">${esc(q)}</bdi>`).join('<br>') + '</div>' : ''}
    <div class="mut tiny">تقدير من Gemini — مش درجة رسمية. التسجيل بيتبعت لجوجل.</div>
  </div>`;
}

ui.freeIdx = Math.max(0, PROMPTS.indexOf(promptOfDay()));

/* ---------------- header / nav ---------------- */
function header() {
  return `<div><div class="brand">كلامي</div><div class="sub">نطق وحوارات</div></div>
    <div class="hright"><span class="pill">${esc(S.level)}</span><button class="icobtn" data-act="settings" title="الإعدادات">⚙</button></div>`;
}
function nav() {
  const items = [['today', 'النهاردة', '☀'], ['drills', 'نطق', '🔈'], ['dial', 'حوارات', '💬'], ['free', 'كلام حر', '🎙'], ['prog', 'تقدمي', '📈']];
  return `<nav>${items.map(([id, name, ic]) => `<button class="${ui.tab === id ? 'on' : ''}" data-act="tab" data-tab="${id}"><span class="ni">${ic}</span><span>${name}</span></button>`).join('')}</nav>`;
}

/* ---------------- today ---------------- */
function pickGroup() {
  // weakest group first: lowest average, then fewest done
  let best = null, bestScore = 1e9;
  DRILLS.forEach(g => {
    const st = S.drills[g.id] || { n: 0, sum: 0, done: {} };
    const avg = st.n ? st.sum / st.n : 60;
    const doneN = Object.keys(st.done || {}).length;
    const score = avg - doneN * 0.6;
    if (score < bestScore) { bestScore = score; best = g; }
  });
  return best || DRILLS[0];
}
function nextDialogue() {
  const lv = S.level;
  const sorted = DIALOGUES.slice().sort((a, b) => Math.abs(lvIdx(a.level) - lvIdx(lv)) - Math.abs(lvIdx(b.level) - lvIdx(lv)));
  const open = sorted.find(d => { const st = S.dial[d.id] || { done: {} }; return d.lines.filter(l => l.r === 'B').some((_, i) => true) && countDone(d) < d.lines.filter(l => l.r === 'B').length; });
  return open || sorted[0];
}
function countDone(d) { const st = S.dial[d.id] || { done: {} }; return Object.keys(st.done || {}).length; }
function promptOfDay() {
  const pool = PROMPTS.filter(p => lvIdx(p.lv) <= lvIdx(S.level) + 1);
  const list = pool.length ? pool : PROMPTS;
  const d = new Date();
  const seed = d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
  return list[seed % list.length];
}
function renderToday() {
  const g = pickGroup();
  const dl = nextDialogue();
  const pr = promptOfDay();
  const d = S.days[today()] || { n: 0, sum: 0, steps: {} };
  const steps = d.steps || {};
  const doneN = [steps.drill, steps.dial, steps.free].filter(Boolean).length;
  const gDone = Object.keys((S.drills[g.id] || {}).done || {}).length;
  const dTotal = dl.lines.filter(l => l.r === 'B').length;
  const dDone = countDone(dl);
  return `
  <div class="card hero">
    <div class="row spread"><div><div class="mut">جلسة النهاردة</div><div class="big">${doneN}/3</div></div>
      <div class="mut">${d.n ? 'متوسط النهاردة ' + Math.round(d.sum / d.n) : 'لسه مبدأناش'} · ${streak()} يوم ورا بعض</div></div>
    <div class="bar"><i style="width:${Math.round(doneN / 3 * 100)}%"></i></div>
  </div>
  <div class="card">
    <h2>١. نطق — ${esc(g.name)}</h2>
    <div class="mut">${esc(g.sub)} · ${gDone}/${g.lines.length} سطر</div>
    <div class="mut small">${esc(g.tip)}</div>
    <button class="btn" data-act="open-drill" data-id="${g.id}">${gDone ? 'كمّل التدريب' : 'ابدأ التدريب'} ←</button>
  </div>
  <div class="card">
    <h2>٢. حوار — ${esc(dl.title)}</h2>
    <div class="mut">${esc(dl.topic)} · ${esc(dl.level)} · ${dDone}/${dTotal} من جملك</div>
    <button class="btn" data-act="open-dial" data-id="${dl.id}">${dDone ? 'كمّل الحوار' : 'ابدأ الحوار'} ←</button>
  </div>
  <div class="card">
    <h2>٣. كلام حر</h2>
    <div class="q" dir="ltr">${esc(pr.q)}</div>
    <div class="mut">${esc(pr.ar)}</div>
    <button class="btn" data-act="open-free" data-i="${PROMPTS.indexOf(pr)}">اتكلم ←</button>
  </div>
  <div class="card soft">
    <div class="mut small">كل جلسة ٥–١٠ دقايق. اسمع، سجل، وشوف اللي محتاج تصليح. التسجيل والتقييم بيحتاجوا مفتاح Gemini من الإعدادات.</div>
  </div>`;
}
function streak() {
  let n = 0; const d = new Date();
  for (; ;) {
    const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const rec = S.days[k];
    if (rec && rec.n > 0) { n++; d.setDate(d.getDate() - 1); } else break;
  }
  return n;
}

/* ---------------- drills ---------------- */
function renderDrills() {
  const g = DRILLS.find(x => x.id === ui.drill) || DRILLS[0];
  const st = S.drills[g.id] || { n: 0, sum: 0, done: {} };
  const doneN = Object.keys(st.done || {}).length;
  return `
  <div class="chips">${DRILLS.map(x => `<button class="${x.id === g.id ? 'on' : ''}" data-act="drill" data-id="${x.id}">${esc(x.name)}</button>`).join('')}</div>
  <div class="card">
    <h2>${esc(g.name)} <span class="mut small">${esc(g.sub)}</span></h2>
    <div class="mut small">${esc(g.tip)}</div>
    <div class="bar"><i style="width:${Math.round(doneN / g.lines.length * 100)}%"></i></div>
    <div class="mut tiny">${doneN}/${g.lines.length} سطر اتجرب${st.n ? ' · متوسط ' + Math.round(st.sum / st.n) : ''}</div>
  </div>
  ${g.lines.map((ln, i) => lineCard(ln, g, i, st)).join('')}`;
}
function lineCard(ln, g, i, st) {
  const best = (st.done || {})[i];
  return `<div class="card line" data-line="${i}">
    <div class="en-big" dir="ltr">${esc(ln.en)}</div>
    <div class="ar-sm">${esc(ln.ar)}</div>
    <div class="row2">
      <button class="btn sec small" data-act="say" data-t="${esc(ln.en)}">🔊 اسمع</button>
      <button class="btn sec small" data-act="say" data-t="${esc(ln.en)}" data-slow="1">🐢 بالراحة</button>
      <button class="btn small recbtn" data-act="rec" data-kind="drill" data-t="${esc(ln.en)}" data-g="${g.id}" data-i="${i}">🎙 سجل</button>
    </div>
    <div class="say mut tiny"></div>
    <div class="res">${best != null ? `<div class="bestline">أحسن نتيجة هنا: <span class="sc sm ${scoreCls(best)}">${best}</span></div>` : ''}</div>
  </div>`;
}

/* ---------------- dialogues ---------------- */
function renderDialList() {
  const f = ui.dlgFilter;
  const list = DIALOGUES.filter(d => !f || d.level === f).slice().sort((a, b) => lvIdx(a.level) - lvIdx(b.level));
  return `
  <div class="chips"><button class="${!f ? 'on' : ''}" data-act="dfilter" data-l="">الكل</button>
  ${['A2', 'B1', 'B2', 'C1'].map(l => `<button class="${f === l ? 'on' : ''}" data-act="dfilter" data-l="${l}">${l}</button>`).join('')}</div>
  <div class="card soft"><div class="mut small">في الحوار إنت بتتكلم دور واحد بس (اللي مكتوب «إنت»)، والتطبيق بيقول دور التاني بصوت أمريكاني. سجل كل جملة بتاعتك واتقيّم، وبعدين كمّل.</div></div>
  ${list.map(d => {
    const total = d.lines.filter(l => l.r === 'B').length;
    const done = countDone(d);
    const st = S.dial[d.id] || {};
    return `<button class="card dcard" data-act="open-dial" data-id="${d.id}">
      <div class="row spread"><div><b>${esc(d.title)}</b><div class="mut small">${esc(d.topic)} · ${d.lines.length} جملة</div></div>
      <div class="pill">${esc(d.level)}</div></div>
      <div class="bar"><i style="width:${Math.round(done / total * 100)}%"></i></div>
      <div class="mut tiny">${done}/${total} من جملك${st.best ? ' · أحسن ' + st.best : ''}</div>
    </button>`;
  }).join('')}`;
}
function renderDial() {
  const d = DIALOGUES.find(x => x.id === ui.dlg);
  if (!d) { ui.dlg = null; return renderDialList(); }
  const st = S.dial[d.id] || (S.dial[d.id] = { done: {}, best: 0 }); if (!st.done) st.done = {};
  const bIdxs = d.lines.map((l, i) => l.r === 'B' ? i : -1).filter(i => i >= 0);
  const cur = bIdxs.find(i => st.done[i] == null);
  const curIdx = cur == null ? -1 : cur;
  return `
  <div class="row spread">
    <button class="btn sec small" data-act="back-dials">→ كل الحوارات</button>
    <button class="btn sec small ${ui.auto ? 'on2' : ''}" data-act="toggle-auto">${ui.auto ? '▶ حوار تلقائي' : '⏸ حوار يدوي'}</button>
  </div>
  <div class="card"><h2>${esc(d.title)} <span class="pill">${esc(d.level)}</span></h2>
    <div class="mut small">${esc(d.note)}</div></div>
  <div class="chat">
  ${d.lines.map((l, i) => {
    const mine = l.r === 'B';
    const doneScore = st.done[i];
    const isCur = i === curIdx;
    const dim = curIdx >= 0 && i > curIdx ? 'dim' : '';
    return `<div class="bub ${mine ? 'me' : 'them'} ${isCur ? 'cur' : ''} ${dim}">
      <div class="who">${mine ? 'إنت' : 'التاني'}</div>
      <div class="en-big sm" dir="ltr">${esc(l.en)}</div>
      <div class="ar-sm">${esc(l.ar)}</div>
      <div class="row2">
        <button class="btn sec small" data-act="say" data-t="${esc(l.en)}">🔊</button>
        <button class="btn sec small" data-act="say" data-t="${esc(l.en)}" data-slow="1">🐢</button>
        ${mine ? `<button class="btn small recbtn" data-act="rec" data-kind="dial" data-t="${esc(l.en)}" data-d="${d.id}" data-i="${i}" ${isCur ? '' : 'disabled'}>🎙 ${isCur ? 'سجل' : (doneScore != null ? 'خلصت' : 'بعدين')}</button>` : ''}
        ${doneScore != null && doneScore >= 0 ? `<span class="sc sm ${scoreCls(doneScore)}">${doneScore}</span>` : ''}
        ${doneScore === -1 ? `<span class="pill">تخطي</span>` : ''}
        ${isCur ? `<button class="btn sec small" data-act="skip-line" data-d="${d.id}" data-i="${i}">تخطي</button>` : ''}
      </div>
      <div class="say mut tiny"></div>
      <div class="res"></div>
    </div>`;
  }).join('')}
  </div>
  <div class="card soft"><div class="mut small">${curIdx < 0 ? 'خلصت الحوار كله 👏 تقدر تعيده من الأول أو تفتح حوار تاني.' : 'الجملة الجاية بتاعتك: رقم ' + (bIdxs.indexOf(curIdx) + 1) + ' من ' + bIdxs.length}</div>
  ${curIdx < 0 ? `<button class="btn sec" data-act="reset-dial" data-id="${d.id}">أعد الحوار من الأول</button>` : ''}</div>`;
}

/* ---------------- free talk ---------------- */
function renderFree() {
  const p = PROMPTS[ui.freeIdx] || PROMPTS[0];
  const mine = S.hist.filter(h => h.k === 'free').slice(-5).reverse();
  return `
  <div class="card">
    <h2>اتكلم بحرية</h2>
    <div class="q" dir="ltr">${esc(p.q)}</div>
    <div class="mut">${esc(p.ar)} · ${esc(p.lv)}</div>
    <div class="row2">
      <button class="btn small recbtn" data-act="rec" data-kind="free" data-t="${esc(p.q)}" data-i="${ui.freeIdx}">🎙 ابدأ التسجيل</button>
      <button class="btn sec small" data-act="next-prompt">سؤال تاني ↻</button>
    </div>
    <div class="say mut tiny"></div>
    <div class="res" id="freeRes">${ui.freeRes || ''}</div>
    <div class="mut tiny">اتكلم ٣٠–٦٠ ثانية. التطبيق بيسمعك وبيقولك إيه اللي يتقال أحسن وإزاي.</div>
  </div>
  ${mine.length ? `<div class="card"><h2>آخر محاولاتك</h2>${mine.map(h => `<div class="item"><span class="mut tiny">${new Date(h.t).toLocaleDateString('ar-EG')}</span><span class="sc sm ${scoreCls(h.score)}">${h.score}</span></div>`).join('')}</div>` : ''}`;
}

/* ---------------- progress ---------------- */
function renderProg() {
  const last = S.hist.slice(-20);
  const avg = last.length ? Math.round(last.reduce((a, b) => a + b.score, 0) / last.length) : 0;
  const days = [];
  for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); days.push({ k, n: (S.days[k] || {}).n || 0 }); }
  const maxN = Math.max(1, ...days.map(d => d.n));
  const sounds = Object.entries(S.sounds || {}).sort((a, b) => b[1].n - a[1].n).slice(0, 6);
  const total = S.hist.length;
  const mins = Math.round(total * 0.35);
  return `
  <div class="card">
    <h2>تقدمك</h2>
    <div class="ringwrap"><div class="ring2" style="background:conic-gradient(var(--ac) 0 ${avg}%,#1b2547 ${avg}% 100%)"><b>${avg || '—'}</b><small>متوسط آخر ${last.length || 0}</small></div>
    <div class="statcol"><div class="stat"><b>${total}</b><small>محاولة</small></div><div class="stat"><b>${streak()}</b><small>يوم متصل</small></div><div class="stat"><b>${mins}</b><small>دقيقة تقريباً</small></div></div></div>
  </div>
  <div class="card"><h2>آخر ٧ أيام</h2>
    <div class="bars">${days.map(d => `<div class="bcol"><i style="height:${Math.round(d.n / maxN * 100)}%"></i><span>${d.n || ''}</span></div>`).join('')}</div>
  </div>
  ${sounds.length ? `<div class="card"><h2>أصوات بتتكرر</h2>${sounds.map(([s, v]) => `<div class="item"><bdi dir="ltr">${esc(s)}</bdi><span class="pill">${v.n} مرة</span></div>`).join('')}<div class="mut tiny">دي الأصوات اللي التقييم لاحظها أكتر من مرة.</div></div>` : ''}
  <div class="card"><h2>آخر المحاولات</h2>${S.hist.slice(-12).reverse().map(h => `<div class="item"><span class="mut tiny">${new Date(h.t).toLocaleString('ar-EG', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</span><span class="mut tiny">${{ drill: 'نطق', dial: 'حوار', free: 'كلام حر' }[h.k] || ''}</span><span class="sc sm ${scoreCls(h.score)}">${h.score}</span></div>`).join('') || '<div class="mut small">لسه مفيش محاولات.</div>'}</div>`;
}

/* ---------------- settings ---------------- */
function renderSettings() {
  return `<div class="sheet"><div class="sheetin">
  <div class="row spread"><h2>الإعدادات</h2><button class="btn sec small" data-act="settings">اقفل ✕</button></div>
  <label class="f">مستواك</label>
  <div class="seg">${LEVELS.map(l => `<button class="${S.level === l ? 'on' : ''}" data-act="level" data-l="${l}">${l}</button>`).join('')}</div>
  <label class="f">مفتاح Gemini (من Google AI Studio)</label>
  <input id="keyin" type="password" dir="ltr" placeholder="AIza..." value="${esc(gkey())}">
  <div class="row2"><button class="btn small" data-act="save-key">احفظ المفتاح</button><button class="btn sec small" data-act="test-key">جرب المفتاح</button></div>
  <div class="mut tiny" id="keymsg"></div>
  <label class="f">صوت الموديل</label>
  <div class="seg">${TTS_VOICES.map(v => `<button class="${S.voice === v[0] ? 'on' : ''}" data-act="voice" data-v="${v[0]}">${v[1]}</button>`).join('')}</div>
  <div class="mut tiny">الصوت بيتبعت من Gemini لو المفتاح موجود، وإلا بيستخدم صوت المتصفح.</div>
  <label class="f">إعادة الضبط</label>
  <button class="btn sec small" data-act="reset-all">امسح تقدمي كله</button>
  <div class="mut tiny">كل حاجة محفوظة على تليفونك بس. مفيش حساب ومفيش سيرفر. تسجيلاتك بتروح لجوجل بس وقت التقييم.</div>
  <div class="mut tiny">الإصدار ${APP_VER}</div>
  </div></div>`;
}

/* ---------------- onboarding ---------------- */
function renderOnb() {
  return `<div class="onb">
    <div class="logo">🎙</div>
    <h1>كلامي</h1>
    <p class="lead">تطبيق للكلام بس: تسمع الجملة أمريكاني، تسجلها بصوتك، وتعرف إيه اللي محتاج تصليح — وبعدين تتحاور وتتكلم بحرية.</p>
    <label class="f">مستواك</label>
    <div class="seg">${['A2', 'B1', 'B2', 'C1'].map(l => `<button class="${S.level === l ? 'on' : ''}" data-act="level" data-l="${l}">${l}</button>`).join('')}</div>
    <label class="f">مفتاح Gemini (اختياري دلوقتي، مهم للتقييم)</label>
    <input id="keyin" type="password" dir="ltr" placeholder="AIza..." value="${esc(gkey())}">
    <div class="mut tiny">من aistudio.google.com/apikey — مجاني. بيتحفظ على تليفونك بس.</div>
    <button class="btn" data-act="finish-onb">يلا نبدأ</button>
    <div class="mut tiny">تقدر تحط المفتاح بعدين من ⚙. من غيره هتسمع وتتسجل، بس مش هيتقيّمك.</div>
  </div>`;
}

/* ---------------- render ---------------- */
function render() {
  const app = $('#app');
  if (!S.onb) { app.innerHTML = renderOnb(); document.body.classList.add('onb'); return; }
  document.body.classList.remove('onb');
  let body = '';
  if (ui.tab === 'today') body = renderToday();
  else if (ui.tab === 'drills') body = renderDrills();
  else if (ui.tab === 'dial') body = ui.dlg ? renderDial() : renderDialList();
  else if (ui.tab === 'free') body = renderFree();
  else if (ui.tab === 'prog') body = renderProg();
  $('#hdr').innerHTML = header();
  app.innerHTML = body + (ui.settings ? renderSettings() : '');
  $('#tabs').innerHTML = nav();
  if (ui.settings) { const k = $('#keyin'); if (k) k.focus({ preventScroll: true }); }
}

/* ---------------- actions ---------------- */
function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; }, 1600);
  setTimeout(() => t.remove(), 2200);
}
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-act]');
  if (!btn) return;
  const act = btn.dataset.act;
  if (act === 'tab') { ui.tab = btn.dataset.tab; ui.dlg = null; S.tab = ui.tab; save(); render(); window.scrollTo(0, 0); return; }
  if (act === 'drill') { ui.drill = btn.dataset.id; render(); return; }
  if (act === 'open-drill') { ui.drill = btn.dataset.id; ui.tab = 'drills'; S.tab = ui.tab; save(); render(); window.scrollTo(0, 0); return; }
  if (act === 'open-dial') {
    ui.dlg = btn.dataset.id; ui.tab = 'dial'; S.tab = ui.tab; save(); render(); window.scrollTo(0, 0);
    const dd = DIALOGUES.find(x => x.id === btn.dataset.id);
    if (dd && dd.lines[0] && dd.lines[0].r === 'A') { setTimeout(() => { say(dd.lines[0].en, false); }, 400); }
    return;
  }
  if (act === 'next-line') { await advanceDial(btn.dataset.d, Number(btn.dataset.i)); return; }
  if (act === 'skip-line') {
    const dd = S.dial[btn.dataset.d] || (S.dial[btn.dataset.d] = { done: {}, best: 0 });
    if (!dd.done) dd.done = {};
    dd.done[Number(btn.dataset.i)] = -1; save();
    await advanceDial(btn.dataset.d, Number(btn.dataset.i)); return;
  }
  if (act === 'back-dials') { ui.dlg = null; render(); window.scrollTo(0, 0); return; }
  if (act === 'open-free') { ui.freeIdx = Number(btn.dataset.i) || 0; ui.freeRes = null; ui.tab = 'free'; S.tab = ui.tab; save(); render(); window.scrollTo(0, 0); return; }
  if (act === 'next-prompt') {
    const pool = PROMPTS.map((p, i) => i).filter(i => lvIdx(PROMPTS[i].lv) <= lvIdx(S.level) + 1);
    const pick = pool.filter(i => i !== ui.freeIdx);
    ui.freeIdx = pick.length ? pick[Math.floor(Math.random() * pick.length)] : (ui.freeIdx + 1) % PROMPTS.length;
    ui.freeRes = null; render(); return;
  }
  if (act === 'dfilter') { ui.dlgFilter = btn.dataset.l; render(); return; }
  if (act === 'toggle-auto') { ui.auto = !ui.auto; render(); return; }
  if (act === 'reset-dial') { S.dial[btn.dataset.id] = { done: {}, best: 0 }; save(); render(); return; }
  if (act === 'settings') { ui.settings = !ui.settings; render(); return; }
  if (act === 'level') { const ki = $('#keyin'); if (ki && ki.value.trim()) localStorage.setItem('spk.key', ki.value.trim()); S.level = btn.dataset.l; save(); render(); return; }
  if (act === 'voice') { S.voice = btn.dataset.v; save(); audioCache.clear(); render(); return; }
  if (act === 'finish-onb') { const k = $('#keyin'); if (k) { localStorage.setItem('spk.key', k.value.trim()); } S.onb = true; save(); render(); window.scrollTo(0, 0); return; }
  if (act === 'save-key') { const k = $('#keyin'); if (k) { localStorage.setItem('spk.key', k.value.trim()); audioCache.clear(); toast('اتحفظ'); } return; }
  if (act === 'test-key') {
    const k = $('#keyin'); if (k) localStorage.setItem('spk.key', k.value.trim());
    const m = $('#keymsg'); if (m) m.textContent = 'بجرب...';
    try { await gemini('Return JSON {"ok":true}', null, null, 0); if (m) m.textContent = '✅ المفتاح شغال.'; }
    catch (err) { if (m) m.textContent = '❌ ' + aiErr(err); }
    return;
  }
  if (act === 'reset-all') { if (confirm('تمسح كل التقدم والنتائج؟')) { localStorage.removeItem(K); S = defaults(); S.onb = true; ui.tab = 'today'; ui.dlg = null; save(); render(); } return; }
  if (act === 'say') {
    const card = btn.closest('.card, .bub');
    const note = card ? card.querySelector('.say') : null;
    const t = btn.dataset.t;
    if (note) note.textContent = gkey() ? 'بجهز الصوت...' : '';
    try { await say(t, btn.dataset.slow === '1'); if (note) note.textContent = gkey() ? '' : 'صوت المتصفح (حط مفتاح Gemini لصوت أحسن).'; }
    catch (err) { if (note) note.textContent = aiErr(err); }
    return;
  }
  if (act === 'rec') { handleRec(btn); return; }
});

async function handleRec(btn) {
  const card = btn.closest('.card, .bub');
  const note = card ? card.querySelector('.say') : null;
  const res = card ? card.querySelector('.res') : null;
  if (rec) {
    // stop
    btn.textContent = '⏳ بحلل...'; btn.disabled = true;
    const blob = await stopRec();
    if (note) note.textContent = '';
    if (!blob) { resetRecBtn(btn); return; }
    const kind = btn.dataset.kind, target = btn.dataset.t;
    if (ui.lastUrl) { try { URL.revokeObjectURL(ui.lastUrl); } catch (e) { } }
    ui.lastBlob = blob; ui.lastUrl = URL.createObjectURL(blob);
    if (!gkey()) {
      if (res) res.innerHTML = `<div class="note">سجلت ✅ — بس محتاج مفتاح Gemini عشان أقيّمك. <button class="btn sec small" data-act="settings">افتح الإعدادات</button><br><button class="btn sec small" data-act="playme">🔁 اسمع نفسك</button></div>`;
      resetRecBtn(btn); return;
    }
    try {
      const meta = { target, id: target, group: btn.dataset.g, lineId: btn.dataset.i, dlg: btn.dataset.d, idx: Number(btn.dataset.i), topic: target, single: target.trim().split(/\s+/).length === 1 };
      const j = await assessAudio(blob, kind, meta);
      if (res) res.innerHTML = (kind === 'free' ? freeHtml(j) : assessHtml(j)) + `<button class="btn sec small" data-act="playme">🔁 اسمع نفسك</button>`;
      if (kind === 'free') ui.freeRes = res.innerHTML;
      if (kind === 'dial' && res) {
        res.innerHTML += `<button class="btn small" data-act="next-line" data-d="${btn.dataset.d}" data-i="${btn.dataset.i}">التالي ←</button>`;
      }
      if (kind === 'drill') { const g = btn.dataset.g; if (g) { /* refresh best line next render */ } }
      resetRecBtn(btn);
    } catch (err) {
      if (res) res.innerHTML = `<div class="note bad">${esc(aiErr(err))}</div>`;
      resetRecBtn(btn);
    }
    return;
  }
  // start
  try {
    await startRec();
    btn.textContent = '⏹ وقف';
    btn.classList.add('live');
    if (note) note.textContent = 'بسجل... اتكلم عادي وبعدين دوس وقف.';
    const maxMs = btn.dataset.kind === 'free' ? 75000 : 20000;
    setTimeout(() => { if (rec && btn.classList.contains('live')) btn.click(); }, maxMs);
  } catch (err) { if (note) note.textContent = aiErr(err); }
}
function resetRecBtn(btn) {
  btn.disabled = false;
  btn.classList.remove('live');
  btn.textContent = btn.dataset.kind === 'free' ? '🎙 ابدأ التسجيل' : '🎙 سجل';
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act="playme"]');
  if (!b || !ui.lastUrl) return;
  stopAudio();
  const a = new Audio(ui.lastUrl); player = a; a.play().catch(() => { });
});
async function advanceDial(dlgId, idx) {
  const d = DIALOGUES.find(x => x.id === dlgId);
  if (!d) return;
  let i = idx + 1;
  // play the partner line(s), then land on the next line of his
  if (i < d.lines.length && d.lines[i].r === 'A') {
    await say(d.lines[i].en, false);
    i++;
    if (i < d.lines.length && d.lines[i].r === 'A') { await say(d.lines[i].en, false); i++; }
  }
  ui.dlg = dlgId; ui.dlgIdx = i;
  render();
  const el = document.querySelector('.bub.cur');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ---------------- boot ---------------- */
render();
if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').catch(() => { }); }
