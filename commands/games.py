# commands/games.py
import random
def handle(client, message, cmd, text):
    if cmd in ("حجر", "ورقة", "مقص"):
        choices = ["حجر", "ورقة", "مقص"]
        bot_choice = random.choice(choices)
        if cmd == bot_choice:
            result = "🤝 *تعادل!*"
        elif (cmd == "حجر" and bot_choice == "مقص") or (cmd == "ورقة" and bot_choice == "حجر") or (cmd == "مقص" and bot_choice == "ورقة"):
            result = "🎉 *فزت!*"
        else:
            result = "😹 *خسرت!*"
        client.reply_message(f"🎮 *حجر ورقة مقص*\n\n👤 أنت: {cmd}\n🤖 البوت: {bot_choice}\n\n{result}", message)
    elif cmd == "تخمين":
        client.reply_message("🎲 *لعبة التخمين*\n\n`.تخمين [رقم من 1 إلى 10]`", message)
