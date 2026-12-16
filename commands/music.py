# commands/music.py
def handle(client, message, cmd, text):
    if cmd == "اغنية":
        s = text.replace(".اغنية", "").strip()
        if not s:
            client.reply_message("❌ `.اغنية [الاسم]`", message); return
        client.reply_message(f"🎵 *بحث*\n\n{s}\n⚠️ يحتاج API.", message)
    elif cmd == "كلمات":
        s = text.replace(".كلمات", "").strip()
        client.reply_message(f"📜 *كلمات*\n\n{s}\n⚠️ يحتاج API.", message)
