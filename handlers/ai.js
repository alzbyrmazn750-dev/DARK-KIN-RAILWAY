const axios=require('axios');
async function askAI(question){
 const key=process.env.OPENROUTER_API_KEY;
 if(!key)return '⚠️ الذكاء الاصطناعي غير مفعّل. أضف مفتاح OpenRouter الجديد إلى ملف .env.';
 try{
  const response=await axios.post('https://openrouter.ai/api/v1/chat/completions',{
   model:process.env.OPENROUTER_MODEL||'google/gemini-2.0-flash-001',
   messages:[{role:'system',content:'أنت مساعد عربي مهذب ومفيد. أجب بوضوح.'},{role:'user',content:String(question).slice(0,6000)}]
  },{headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json','HTTP-Referer':process.env.APP_URL||'http://localhost','X-Title':'LASINDU MINI'},timeout:30000});
  const answer=response.data?.choices?.[0]?.message?.content;
  return typeof answer==='string'&&answer.trim()?answer.trim():'لم يصل رد صالح من خدمة الذكاء الاصطناعي.';
 }catch(e){console.error('OpenRouter:',e.response?.data?.error?.message||e.message);return 'تعذر الاتصال بالذكاء الاصطناعي. تحقق من المفتاح وحدود الاستخدام.';}
}
module.exports={askAI};
