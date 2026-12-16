# commands/__init__.py
from . import download, ai, games, tools, music, group, admin, security, image, text, math, info

def dispatch(client, message, cmd, full_text):
    text = full_text

    if cmd in ("يوتيوب", "تيكتوك", "انستقرام", "صوت", "ملف"):
        download.handle(client, message, cmd, text)
    elif cmd in ("اسأل", "ترجم", "لخص", "صور"):
        ai.handle(client, message, cmd, text)
    elif cmd in ("حجر", "تخمين", "ورقة", "مقص"):
        games.handle(client, message, cmd, text)
    elif cmd in ("qr", "اختصار", "كلمة", "حاسبة"):
        tools.handle(client, message, cmd, text)
    elif cmd in ("اغنية", "كلمات"):
        music.handle(client, message, cmd, text)
    elif cmd in ("ترحيب", "طرد", "رفع", "قفل", "فتح"):
        group.handle(client, message, cmd, text)
    elif cmd in ("اذاعة", "احصائيات", "اعادة", "تحديث"):
        admin.handle(client, message, cmd, text)
    elif cmd in ("كشف", "حظر", "انتي", "فحص"):
        security.handle(client, message, cmd, text)
    elif cmd in ("ستيكر", "فلتر", "كتابة", "ميمز"):
        image.handle(client, message, cmd, text)
    elif cmd in ("عكس", "كبير", "صغير", "زخرفة"):
        text.handle(client, message, cmd, text)
    elif cmd in ("احسب", "نسبة", "تحويل", "عمر"):
        math.handle(client, message, cmd, text)
    elif cmd in ("طقس", "وقت", "معلومة", "ترجمة"):
        info.handle(client, message, cmd, text)
    else:
        client.reply_message(
            f"❌ الأمر *{cmd}* غير معروف.\n\nاكتب *.menu* لعرض القائمة الكاملة.",
            message
        )
