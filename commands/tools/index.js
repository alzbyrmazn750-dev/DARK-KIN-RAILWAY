function toolsReply(input){
 const t=String(input||'').trim();
 if(t==='.وقت')return `🕒 الوقت الآن: ${new Date().toLocaleTimeString('ar')}`;
 if(t==='.تاريخ')return `📅 التاريخ: ${new Date().toLocaleDateString('ar')}`;
 if(t==='.مطور')return '👨‍💻 المبرمج: مازن الزبير';
 if(t.startsWith('.حاسبة')){
  const e=t.replace(/^\\.حاسبة\\s*/,'').replace(/\\s/g,'');
  if(!e||e.length>100||!/^[0-9+*/().-]+$/.test(e))return 'طريقة الاستخدام: .حاسبة 20+30';
  try{const v=Function('"use strict";return ('+e+')')();return Number.isFinite(v)?`🧮 النتيجة: ${v}`:'❌ لا يمكن حساب العملية.';}catch{return '❌ تحقق من صيغة العملية.';}
 }
 if(t.startsWith('.نسبة')){const p=t.split(/\\s+/),a=Number(p[1]),b=Number(p[2]);if(p.length!==3||!Number.isFinite(a)||!Number.isFinite(b))return 'طريقة الاستخدام: .نسبة 200 15';return `📊 النتيجة: ${a*b/100}`;}
 if(t.startsWith('.عشوائي')){const p=t.split(/\\s+/),a=Number(p[1]),b=Number(p[2]);if(p.length!==3||!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a>b||b-a>1000000)return 'طريقة الاستخدام: .عشوائي 1 100';return `🎲 الرقم العشوائي: ${Math.floor(Math.random()*(b-a+1))+a}`;}
 return null;
}
module.exports={toolsReply};
