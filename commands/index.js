const { findReply, startRiddle } = require('./replies');
const { toolsReply } = require('./tools');

const sections = [
  '📥 التحميل والتنزيل',
  '🧠 الذكاء الاصطناعي',
  '🎮 الترفيه والألعاب',
  '🛠️ الأدوات الذكية',
  '🎵 الموسيقى والصوتيات',
  '👥 إدارة المجموعات',
  '👑 مركز تحكم الإدارة',
  '🔐 الحماية والخصوصية',
  '🎨 الصور والتصميم',
  '📝 الكتابة والنصوص',
  '🧮 الرياضيات والحسابات',
  '🌐 المعلومات العامة'
];

function mainMenu() {
  return `╔══════════════════════════════════╗
║           ⚜ DARK KIN ⚜           ║
║         𓆩 PREMIUM BOT 𓆪         ║
║                                  ║
║          👑 المبرمج 👑           ║
║           مازن الزبير            ║
║         MAZEN AL-ZUBAIR          ║
╠══════════════════════════════════╣
║           ✦ MAIN MENU ✦          ║
╠══════════════════════════════════╣
${sections.map((s, i) => `║  ⟦ ${(i + 1).toString().padStart(2, '0')} ⟧ ${s}`).join('\n')}
╠══════════════════════════════════╣
║       ⚡ POWERED BY DARK KIN ⚡   ║
║      اختر رقم القسم لاستكشافه   ║
╚══════════════════════════════════╝`;
}

function sectionMenu(n) {
  if (!Number.isInteger(n) || n < 1 || n > 12)
    return '❌ رقم القسم غير صحيح.';

  const menus = {
    2: '🧠 الذكاء الاصطناعي\n.ai سؤالك',
    3: '🎮 الترفيه والألعاب\n.نكتة\n.لغز\n.تحدي\n.زواج',
    4: '🛠️ الأدوات الذكية\n.وقت\n.تاريخ\n.حاسبة 20+30\n.نسبة 200 15\n.عشوائي 1 100\n.مطور',
    10: '📝 الكتابة والنصوص\n.خاطرة\n.صداقة\n.أمل\n.إسلامية'
  };

  return menus[n] ||
    `╔═══〔 ${sections[n - 1]} 〕═══╗
هذا القسم لا يحتوي بعد على أوامر منفذة.
╚════════════════════════════╝`;
}

function commandReply(input, jid) {
  const t = String(input || '').trim().toLowerCase();

  if (['.القائمة', '.القائمه', '.menu', '.اوامر', '.allmenu'].includes(t))
    return mainMenu();

  const m = t.match(/^(?:\.قسم\s*)?([1-9]|1[0-2])$/);
  if (m) return sectionMenu(Number(m[1]));

  if (['.نكتة', '.نكته'].includes(t)) return findReply('نكتة');
  if (t === '.لغز') return startRiddle(jid);
  if (t === '.تحدي') return '🎯 تحدي اليوم: اذكر ثلاثة أشياء تشعر بالامتنان لها!';
  if (t === '.زواج') return findReply('زواج');
  if (t === '.خاطرة') return findReply('خاطرة');
  if (t === '.صداقة') return findReply('صداقة');
  if (t === '.أمل' || t === '.امل') return findReply('أمل');
  if (t === '.إسلامية' || t === '.اسلامية') return findReply('إسلامية');

  return toolsReply(input);
}

module.exports = { mainMenu, sectionMenu, commandReply };
