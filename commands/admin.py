# commands/admin.py
def handle(client, message, cmd, text):
    if cmd == "اذاعة":
        m = text.replace(".اذاعة", "").strip()
        if not m:
            client.reply_message("❌ `.اذاعة [نص]`", message); return
        client.reply_message(f"📢 *إذاعة*\n\n{m}", message)
    elif cmd == "احصائيات":
        client.reply_message("📊 *إحصائيات*\n\n⚜ DARK KIN\n👑 مازن الزبير\n🔧 Neonize", message)
    elif cmd == "اعادة":
        client.reply_message("🔄 *إعادة تشغيل*", message)
    elif cmd == "تحديث":
        client.reply_message("⬆️ *تحديث*\n✅ أحدث إصدار.", message)
