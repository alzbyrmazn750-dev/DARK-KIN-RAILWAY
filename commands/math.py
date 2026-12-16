# commands/math.py
import re
def handle(client, message, cmd, text):
    if cmd == "احسب":
        expr = text.replace(".احسب", "").strip()
        if not expr:
            client.reply_message("❌ `.احسب 2 + 2`", message); return
        if not re.fullmatch(r"[0-9+\-*/(). %]+", expr):
            client.reply_message("❌ رموز غير مسموحة.", message); return
        try:
            result = eval(expr)
            client.reply_message(f"🧮 *النتيجة*\n\n`{expr} = {result}`", message)
        except Exception:
            client.reply_message("❌ تعبير غير صحيح.", message)
    elif cmd == "نسبة":
        client.reply_message("📊 `.نسبة 25%`", message)
    elif cmd == "تحويل":
        client.reply_message("💱 `.تحويل 100 USD YER`", message)
    elif cmd == "عمر":
        client.reply_message("🎂 `.عمر 2000-01-01`", message)
