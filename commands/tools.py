# commands/tools.py
import random, string
def handle(client, message, cmd, text):
    if cmd == "qr":
        data = text.replace(".qr", "").strip()
        if not data:
            client.reply_message("❌ `.qr https://example.com`", message); return
        client.reply_message(f"📱 *QR*\n\n{data}\n\n⚠️ يحتاج مكتبة `qrcode`.", message)
    elif cmd == "اختصار":
        client.reply_message("🔗 *اختصار*\n\n`.اختصار https://...`", message)
    elif cmd == "كلمة":
        parts = text.split()
        length = int(parts[2]) if len(parts) > 2 and parts[2].isdigit() else 12
        length = min(length, 64)
        pw = "".join(random.choices(string.ascii_letters + string.digits + "!@#$%^&*", k=length))
        client.reply_message(f"🔐 *كلمة السر*\n\n`{pw}`\n📏 الطول: {length}", message)
    elif cmd == "حاسبة":
        client.reply_message("🧮 *الحاسبة*\n\n`.احسب 2 + 2`", message)
