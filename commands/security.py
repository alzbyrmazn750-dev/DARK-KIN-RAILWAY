# commands/security.py
def handle(client, message, cmd, text):
    if cmd == "كشف":
        client.reply_message("🔍 *كشف*\n`.كشف @رقم`", message)
    elif cmd == "حظر":
        client.reply_message("🚫 *حظر*\n`.حظر @رقم`", message)
    elif cmd == "انتي":
        client.reply_message("🛡️ *مكافحة السبام*", message)
    elif cmd == "فحص":
        client.reply_message("🔗 *فحص الروابط*\n`.فحص https://...`", message)
