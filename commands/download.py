# commands/download.py
def handle(client, message, cmd, text):
    if cmd == "يوتيوب":
        client.reply_message("📥 *تحميل يوتيوب*\n\nأرسل الرابط:\n`.يوتيوب https://youtube.com/...`\n\n⚠️ يحتاج مكتبة `yt-dlp`.", message)
    elif cmd == "تيكتوك":
        client.reply_message("📥 *تحميل تيكتوك*\n\nأرسل الرابط:\n`.تيكتوك https://vm.tiktok.com/...`", message)
    elif cmd == "انستقرام":
        client.reply_message("📥 *تحميل انستقرام*\n\nأرسل الرابط:\n`.انستقرام https://instagram.com/p/...`", message)
    elif cmd == "صوت":
        client.reply_message("🎵 *استخراج صوت*\n\nأرسل رابط الفيديو:\n`.صوت [رابط]`", message)
    elif cmd == "ملف":
        client.reply_message("📁 *تحميل ملف*\n\nأرسل رابط الملف:\n`.ملف [رابط]`", message)
