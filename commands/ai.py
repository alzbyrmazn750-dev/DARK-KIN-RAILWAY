# commands/ai.py
import random
AI_REPLIES = [
    "🧠 *سؤال ذكي!* لكن حالياً الذكاء الاصطناعي غير مفعّل.",
    "🤔 *هممم...* أضف مفتاح API أولاً.",
    "💭 *سؤال رائع!* يحتاج اتصال بخدمة AI خارجية.",
]
def handle(client, message, cmd, text):
    if cmd == "اسأل":
        q = text.replace(".اسأل", "").strip()
        if not q:
            client.reply_message("❌ اكتب سؤالك:\n`.اسأل ما هو الذكاء الاصطناعي؟`", message); return
        client.reply_message(random.choice(AI_REPLIES), message)
    elif cmd == "ترجم":
        client.reply_message("🌐 *الترجمة*\n\n`.ترجم Hello world`\n⚠️ يحتاج مكتبة `deep-translator`.", message)
    elif cmd == "لخص":
        client.reply_message("📝 *تلخيص*\n\n`.لخص [النص]`", message)
    elif cmd == "صور":
        client.reply_message("🎨 *توليد الصور*\n\n`.صور قطة تركب دراجة`\n⚠️ يحتاج مفتاح API.", message)
