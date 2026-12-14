const settings = require('./settings');

function getText(message) {
    return String(
        message?.conversation ||
        message?.extendedTextMessage?.text ||
        ''
    ).trim();
}

async function handleGroupMessage(sock, msg) {
    const jid = msg.key?.remoteJid;

    if (!jid || !jid.endsWith('@g.us')) return;

    const text = getText(msg.message);
    const config = settings.getSettings();

    if (!text) return;

    if (text === '.معلومات' || text === '.معلومات المجموعة') {
        try {
            const metadata = await sock.groupMetadata(jid);

            await sock.sendMessage(jid, {
                text:
                    `╭━━〔 👥 معلومات المجموعة 〕━━╮\n` +
                    `│ الاسم: ${metadata.subject}\n` +
                    `│ عدد الأعضاء: ${metadata.participants.length}\n` +
                    `│ الوصف: ${metadata.desc || 'لا يوجد وصف'}\n` +
                    `╰━━━━━━━━━━━━━━━━━━╯`
            });
        } catch (error) {
            console.error('Group info error:', error.message);
        }

        return;
    }

    if (config.mentionAlerts && msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.length) {
        const owner = String(process.env.OWNER_NUMBER || '').replace(/\D/g, '');
        const mentions = msg.message.extendedTextMessage.contextInfo.mentionedJid;

        if (owner && mentions.some(user => String(user).split('@')[0].split(':')[0] === owner)) {
            try {
                await sock.sendMessage(`${owner}@s.whatsapp.net`, {
                    text: '🔔 تم الإشارة إليك في إحدى مجموعات واتساب.'
                });
            } catch (error) {
                console.error('Mention alert error:', error.message);
            }
        }
    }
}

async function handleParticipantsUpdate(sock, update) {
    const config = settings.getSettings();
    const groupId = update.id;

    if (!groupId || !Array.isArray(update.participants)) return;

if (update.action === 'add' && config.welcome) {
    for (const participant of update.participants) {
        const memberJid = participant.id;

        if (!memberJid) continue;

        await sock.sendMessage(groupId, {
            text: `👋 أهلاً وسهلاً بالعضو الجديد @${memberJid.split('@')[0]} في مجموعتنا ❤️`,
            mentions: [memberJid]
        });
    }
}
}

module.exports = {
    handleGroupMessage,
    handleParticipantsUpdate
};
