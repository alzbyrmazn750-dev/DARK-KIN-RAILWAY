# commands/group.py
def handle(client, message, cmd, text):
    if cmd == "ترحيب":
        client.reply_message("👋 *تفعيل الترحيب*\n⚠️ يحتاج صلاحيات أدمن.", message)
    elif cmd == "طرد":
        client.reply_message("🚪 *طرد*\n`.طرد @رقم`", message)
    elif cmd == "رفع":
        client.reply_message("⬆️ *رفع مشرف*\n`.رفع @رقم`", message)
    elif cmd == "قفل":
        client.reply_message("🔒 *قفل المجموعة*", message)
    elif cmd == "فتح":
        client.reply_message("🔓 *فتح المجموعة*", message)
