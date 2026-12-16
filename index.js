require('dotenv').config();
const http = require('http');
const fs = require('fs');
const path = require('path');
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, Browsers } = require('@whiskeysockets/baileys');
const { mainMenu, sectionMenu, commandReply } = require('./commands');
const settings = require('./commands/settings');
const { findReply, checkRiddle } = require('./commands/replies');
const { askAI } = require('./handlers/ai');

const PORT = Number(process.env.PORT || 8080);
const PHONE_NUMBER = String(process.env.WA_PHONE_NUMBER || '').replace(/\D/g, '');
const OWNER_NUMBER = String(process.env.OWNER_NUMBER || '').replace(/\D/g, '');
const SESSION_DIR = process.env.SESSION_DIR || path.join(__dirname, 'session');
const ABSENCE_FILE = path.join(__dirname, 'database', 'absence-data.json');
let sock = null, starting = false, reconnectTimer = null, pairingRequested = false, absenceMode = false;
const processed = new Set(), absenceReplied = new Set();

function isOwner(jid) {
  return Boolean(OWNER_NUMBER) && String(jid || '').split('@')[0].split(':')[0] === OWNER_NUMBER;
}
function loadAbsence() {
  try { absenceMode = Boolean(JSON.parse(fs.readFileSync(ABSENCE_FILE, 'utf8')).absenceMode); }
  catch { absenceMode = false; }
}
function saveAbsence() {
  try { fs.mkdirSync(path.dirname(ABSENCE_FILE), {recursive:true}); fs.writeFileSync(ABSENCE_FILE, JSON.stringify({absenceMode}, null, 2)); }
  catch (e) { console.error('تعذر حفظ وضع الغياب:', e.message); }
}
function getText(m) {
  return String(m?.conversation || m?.extendedTextMessage?.text || m?.imageMessage?.caption || m?.videoMessage?.caption || m?.documentMessage?.caption || '').trim();
}
async function send(jid, text) { if (sock && jid && text) await sock.sendMessage(jid, {text:String(text)}); }
async function handleMessage(msg) {
  if (!msg?.message || msg.key?.fromMe) return;
  const jid = msg.key?.remoteJid;
  if (!jid || jid === 'status@broadcast' || jid.endsWith('@g.us') || jid.endsWith('@newsletter')) return;
  const id = msg.key?.id;
  if (!id || processed.has(id)) return;
  processed.add(id);
  if (processed.size > 1500) processed.delete(processed.values().next().value);
  const text = getText(msg.message);
  if (!text) return;

  const cmd = text.trim().toLowerCase();
  if (['.غياب','غياب','.حضور','حضور'].includes(cmd)) {
    if (!isOwner(jid)) return send(jid, 'هذا الأمر مخصص لمالك البوت.');
    absenceMode = cmd.includes('غياب'); absenceReplied.clear(); saveAbsence();
    return send(jid, absenceMode ? '✅ تم تفعيل وضع الغياب.' : '✅ تم إيقاف وضع الغياب.');
  }
  if (['.القائمة','.القائمه','.menu','.اوامر','.allmenu'].includes(cmd)) return send(jid, mainMenu());

  const ai = text.match(/^\.(?:ai|ذكاء)\s+([\s\S]+)$/i);
  if (ai) {
    if (!process.env.OPENROUTER_API_KEY) return send(jid, '⚠️ الذكاء الاصطناعي غير مفعّل؛ أضف مفتاح OpenRouter إلى .env.');
    await send(jid, '🧠 جارٍ التفكير...');
    return send(jid, await askAI(ai[1]));
  }

  const setting = text.match(/^\.(تفعيل|تعطيل|toggle)\s+(\d+)$/);
  if (setting) {
    if (!isOwner(jid)) return send(jid, 'هذا الأمر مخصص لمالك البوت.');
    const [, action, id] = setting;
    const result = action === 'toggle' ? settings.toggle(id) : settings.setEnabled(id, action === 'تفعيل');
    return send(jid, result.message);
  }
  if (/^\.(اعدادات|الاعدادات|settings)$/i.test(text)) return send(jid, settings.menu());

  const section = text.match(/^(?:\.قسم\s*)?([1-9]|1[0-2])$/);
  if (section) return send(jid, sectionMenu(Number(section[1])));

  const result = commandReply(text, jid);
  if (result) return send(jid, result);

  const riddle = checkRiddle(jid, text);
  if (riddle) return send(jid, riddle);

  if (absenceMode && !isOwner(jid)) {
    if (!absenceReplied.has(jid)) {
      absenceReplied.add(jid);
      await send(jid, 'أهلاً بك، مازن مشغول حالياً. وصلت رسالتك وسيراها عند عودته. 🤍');
    }
    return;
  }
  if (settings.isEnabled(4) || settings.isEnabled(12)) {
    const reply = findReply(text);
    if (reply) await send(jid, reply);
  }
}
async function requestPairingCode(socket, state) {
  if (state.creds.registered || !PHONE_NUMBER || pairingRequested) return;
  pairingRequested = true;
  try {
    const code = await socket.requestPairingCode(PHONE_NUMBER);
    console.log('رمز الربط:', code, '\\nأدخل الرمز من واتساب > الأجهزة المرتبطة > ربط جهاز برقم الهاتف.');
  } catch (e) { pairingRequested = false; console.error('تعذر طلب رمز الربط:', e.message); }
}
async function startBot() {
  if (starting) return;
  starting = true;
  try {
    const {state, saveCreds} = await useMultiFileAuthState(SESSION_DIR);
    const socket = makeWASocket({auth:state, browser:Browsers.ubuntu('Chrome'), printQRInTerminal:false, markOnlineOnConnect:false, syncFullHistory:false});
    sock = socket;
    socket.ev.on('creds.update', saveCreds);
    socket.ev.on('connection.update', ({connection,lastDisconnect}) => {
      if (connection === 'connecting' && !state.creds.registered && PHONE_NUMBER) setTimeout(() => { if (sock === socket) requestPairingCode(socket,state); }, 2500);
      if (connection === 'open') console.log('✅ تم الاتصال بواتساب. LASINDU MINI جاهز.');
      if (connection === 'close') {
        const code = lastDisconnect?.error?.output?.statusCode;
        if (sock === socket) sock = null;
        console.log('انقطع الاتصال:', code || 'غير معروف');
        if (code === DisconnectReason.loggedOut) return console.log('يلزم إعادة ربط واتساب.');
        if (!reconnectTimer) reconnectTimer = setTimeout(() => { reconnectTimer=null; startBot(); }, 5000);
      }
    });
socket.ev.on('messages.upsert', async ({messages,type}) => {
      console.log('📩 حدث رسائل:', type, 'عدد الرسائل:', messages?.length || 0);
      if (type !== 'notify') return;
      if (type !== 'notify') return;
      for (const msg of messages || []) try { await handleMessage(msg); } catch(e) { console.error('خطأ رسالة:',e.message); }
    });
  } catch(e) {
    console.error('فشل التشغيل:',e.message);
    if (!reconnectTimer) reconnectTimer = setTimeout(() => { reconnectTimer=null; startBot(); },5000);
  } finally { starting=false; }
}
loadAbsence();
http.createServer((req,res) => { res.writeHead(200,{'Content-Type':'text/plain; charset=utf-8'}); res.end('LASINDU MINI IS ALIVE!'); }).listen(PORT,'0.0.0.0',() => console.log(`خادم الحالة يعمل على ${PORT}`));
if (!OWNER_NUMBER) console.log('⚠️ اضبط OWNER_NUMBER في .env لحماية أوامر المالك.');
startBot();
