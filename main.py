# main.py
from neonize.client import NewClient
from neonize.events import MessageEv, ConnectedEv
from neonize.utils import extract_text
import random

from config import BOT_NAME, PREFIX, SESSION_FILE, PHONE_NUMBER
from menu import build_main_menu, MENU_SECTIONS
from auto_replies.general import get_general_reply
from auto_replies.marriage import get_marriage_reply
from auto_replies.emojis import get_emoji_reply
from auto_replies.jokes import get_random_joke
from riddles.handler import handle_riddle_message, set_active_riddle
from riddles.data import RIDDLES
from commands import dispatch

client = NewClient(SESSION_FILE)


@client.event(ConnectedEv)
def on_connected(client, _):
    print(f"⚜ {BOT_NAME} متصل ✓")


@client.event(MessageEv)
def on_message(client, message):
    text = extract_text(message.Message) or ""
    text = text.strip()
    if not text:
        return

    # 1) الألغاز (بالاقتباس فقط)
    riddle_reply = handle_riddle_message(client, message, text)
    if riddle_reply is not None:
        client.reply_message(riddle_reply, message)
        return

    # 2) القائمة الرئيسية
    if text in (".menu", "القائمة", "menu", "قائمة"):
        client.reply_message(build_main_menu(), message)
        return

    # 3) اختيار قسم (01 - 12)
    if text in MENU_SECTIONS:
        client.reply_message(MENU_SECTIONS[text], message)
        return

    # 4) الردود التلقائية العامة
    general_reply = get_general_reply(text)
    if general_reply:
        client.reply_message(general_reply, message)
        return

    # 5) الردود التلقائية: الزواج
    marriage_reply = get_marriage_reply(text)
    if marriage_reply:
        client.reply_message(marriage_reply, message)
        return

    # 6) الردود التلقائية: الإيموجي
    emoji_reply = get_emoji_reply(text)
    if emoji_reply:
        client.reply_message(emoji_reply, message)
        return

    # 7) طلب لغز
    if text == "لغز":
        riddle = random.choice(RIDDLES)
        chat = str(message.Info.MessageSource.Chat)
        set_active_riddle(chat, riddle)
        client.reply_message(
            f"🧩 *لغز رقم {riddle['id']}*\n\n{riddle['question']}\n\n"
            f"↩️ *اسحب هذه الرسالة ورد بالجواب*",
            message
        )
        return

    # 8) نكتة
    if text in (".نكتة", "نكتة", "joke"):
        client.reply_message(get_random_joke(), message)
        return

    # 9) الأوامر
    if text.startswith(PREFIX):
        cmd = text[len(PREFIX):].split()[0].lower()
        dispatch(client, message, cmd, text)
        return


if __name__ == "__main__":
    print(f"⚜ بدء تشغيل {BOT_NAME}...")
    print(f"📱 رقم البوت: {PHONE_NUMBER}")
    print("🔑 جاري طلب رمز الاقتران (8 خانات)...")
    print("📲 افتح واتساب ← الأجهزة المرتبطة ← ربط جهاز ← الربط برقم الهاتف")

    try:
        code = client.pair_code(PHONE_NUMBER)
        print(f"✅ رمز الاقتران الخاص بك: {code}")
        client.connect()
    except AttributeError:
        print("⚠️ pair_code غير متوفرة في هذا الإصدار. سيتم استخدام QR...")
        client.connect()
    except Exception as e:
        print(f"⚠️ خطأ: {e}")
        client.connect()
