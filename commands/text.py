# commands/text.py
def handle(client, message, cmd, text):
    if cmd == "عكس":
        c = text.replace(".عكس", "").strip()
        if not c:
            client.reply_message("❌ `.عكس مرحبا`", message); return
        client.reply_message(f"🔄 *معكوس*\n\n`{c[::-1]}`", message)
    elif cmd == "كبير":
        c = text.replace(".كبير", "").strip()
        if not c:
            client.reply_message("❌ `.كبير مرحبا`", message); return
        client.reply_message(f"🔠 *نص كبير*\n\n`{c.upper()}`", message)
    elif cmd == "صغير":
        c = text.replace(".صغير", "").strip()
        if not c:
            client.reply_message("❌ `.صغير مرحبا`", message); return
        client.reply_message(f"🔡 *نص صغير*\n\n`{c.lower()}`", message)
    elif cmd == "زخرفة":
        c = text.replace(".زخرفة", "").strip()
        if not c:
            client.reply_message("❌ `.زخرفة مرحبا`", message); return
        client.reply_message(f"💫 *مزخرف*\n\n✨ {' '.join(list(c))} ✨", message)
