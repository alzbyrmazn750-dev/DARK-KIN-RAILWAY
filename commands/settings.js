const fs=require('fs');
const path=require('path');
const DIR=path.join(__dirname,'..','database');
const FILE=path.join(DIR,'settings.json');
const options={1:'تفاعل الرسائل',2:'التفاعل مع الحالات',3:'إشعارات الحالات',4:'الرد التلقائي',5:'الكتابة قبل الرد',6:'التسجيل الصوتي التلقائي',7:'إبقاء البوت متصلاً',8:'الحفظ التلقائي للإعدادات',9:'قراءة الأوامر',10:'الردود الصباحية',11:'الردود المسائية',12:'الرد على التحيات'};
const defaults={1:false,2:false,3:false,4:true,5:false,6:false,7:false,8:true,9:false,10:true,11:true,12:true};
function load(){try{fs.mkdirSync(DIR,{recursive:true});return fs.existsSync(FILE)?{...defaults,...JSON.parse(fs.readFileSync(FILE,'utf8'))}:{...defaults};}catch(e){console.error('Settings load:',e.message);return {...defaults};}}
let state=load();
function save(){try{fs.mkdirSync(DIR,{recursive:true});fs.writeFileSync(FILE,JSON.stringify(state,null,2));return true;}catch(e){console.error('Settings save:',e.message);return false;}}
function menu(){return '╭────「 إعدادات LASINDU 」────╮\\n'+Object.entries(options).map(([id,name])=>`│ ${id}. ${name}: ${state[id]?'✅ شغال':'❌ مطفي'}`).join('\\n')+'\\n│ .تفعيل رقم — تشغيل\\n│ .تعطيل رقم — إيقاف\\n╰────────────────────────╯';}
function setEnabled(number,enabled){const id=Number(number);if(!Number.isInteger(id)||!options[id])return {success:false,message:'❌ رقم الإعداد غير صحيح.'};const old=state[id];state[id]=Boolean(enabled);if((state[8]||id===8)&&!save()){state[id]=old;return {success:false,message:'❌ تعذر حفظ الإعدادات.'};}return {success:true,message:`تم ${state[id]?'تشغيل':'إيقاف'} ميزة: ${options[id]} ${state[id]?'✅':'❌'}`};}
function toggle(number){const id=Number(number);if(id===0)return {success:true,message:'تم الرجوع للقائمة.'};if(!options[id])return {success:false,message:'❌ رقم الإعداد غير صحيح.'};return setEnabled(id,!state[id]);}
module.exports={menu,toggle,setEnabled,isEnabled:n=>Boolean(state[Number(n)]),getSettings:()=>({...state})};
