# riddles/handler.py
import random

active_riddles = {}

def set_active_riddle(chat: str, riddle: dict):
    active_riddles[chat] = riddle

def handle_riddle_message(client, message, text):
    chat = str(message.Info.MessageSource.Chat)

    quoted = None
    try:
        quoted = message.Message.extendedTextMessage.contextInfo.quotedMessage
    except Exception:
        pass

    if not quoted:
        return None

    if chat not in active_riddles:
        return None

    riddle = active_riddles[chat]
    user_answer = text.strip()

    quoted_text = ""
    try:
        quoted_text = quoted.conversation or quoted.extendedTextMessage.text or ""
    except Exception:
        pass

    if "لغز رقم" not in quoted_text and "اسحب هذه الرسالة" not in quoted_text:
        return None

    correct = riddle["answer"]
    if user_answer == correct or correct in user_answer:
        active_riddles.pop(chat, None)
        return (
            f"✅ *إجابة صحيحة!* 🎉\n\n"
            f"🧠 {riddle['explanation']}\n\n"
            f"⚜ أحسنت يا ذكي! DARK KIN يفتخر بك 👑"
        )
    else:
        return random.choice([
            "❌ *إجابة خاطئة يا غبي* 🐒😹\n\nحاول مرة ثانية... أو لا، أنت فاشل أصلاً 😂",
            "❌ *غلط!* 🤦🏻‍♂️\n\nعقلك وين راح؟ 🧠💨 جرب مرة ثانية يا عبقري زمانك 😹",
            "❌ *إجابة غلط* 🙈\n\nحتى القرد كان بيجاوب أحسن منك 🐒😂",
            "❌ *خطأ* 🤷🏻‍♂️\n\nلا تزعل... الغباء مو عيب، العيب إنك ما تحاول 😂",
            "❌ *غلط يا نجم* 🌚\n\nالذكاء مو لك... بس حاول مرة ثانية يا بطل 🏆😂",
        ])
