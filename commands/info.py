# commands/info.py
import random
FACTS = [
    "🐘 الفيل هو الحيوان الوحيد الذي لا يستطيع القفز.",
    "🌊 المحيط الهادئ أكبر من مجموع كل القارات.",
    "🍯 العسل لا يفسد أبداً - تم العثور على عسل عمره 3000 سنة.",
    "🦋 الفراشة تتذوق بأقدامها.",
    "🐬 الدلافين تنادي بعضها بأسماء.",
    "⚡ البرق أسرع 100 مرة من الصوت.",
    "🦒 الزرافة لا تستطيع التثاؤب.",
    "🐙 الأخطبوط له 3 قلوب.",
    "🌙 القمر يبتعد عن الأرض 3.8 سم كل سنة.",
    "🐝 النحل يرى الأشعة فوق البنفسجية.",
]
def handle(client, message, cmd, text):
    if cmd == "طقس":
        c = text.replace(".طقس", "").strip()
        client.reply_message(f"🌤️ *طقس {c}*\n⚠️ يحتاج API.", message)
    elif cmd == "وقت":
        c = text.replace(".وقت", "").strip()
        client.reply_message(f"🕐 *الوقت في {c}*\n⚠️ يحتاج API.", message)
    elif cmd == "معلومة":
        client.reply_message(f"🧠 *معلومة*\n\n{random.choice(FACTS)}", message)
    elif cmd == "ترجمة":
        client.reply_message("🌐 `.ترجمة en مرحبا`", message)
