# commands/image.py
def handle(client, message, cmd, text):
    if cmd == "ستيكر":
        client.reply_message("🎨 *ستيكر*\n⚠️ يحتاج `Pillow`.", message)
    elif cmd == "فلتر":
        client.reply_message("🎭 *فلاتر*", message)
    elif cmd == "كتابة":
        client.reply_message("✍️ *كتابة على صورة*\n`.كتابة [النص]`", message)
    elif cmd == "ميمز":
        client.reply_message("😹 *ميمز*\n`.ميمز [النص]`", message)
