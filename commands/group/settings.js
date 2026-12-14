const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '..', '..', 'database');
const FILE = path.join(DIR, 'group-settings.json');

const defaults = {
    welcome: true,
    goodbye: false,
    notifications: true,
    mentionAlerts: true,
    autoReply: false,
    summary: false
};

function load() {
    try {
        fs.mkdirSync(DIR, { recursive: true });

        if (!fs.existsSync(FILE)) {
            return { ...defaults };
        }

        const saved = JSON.parse(fs.readFileSync(FILE, 'utf8'));
        return { ...defaults, ...saved };
    } catch (error) {
        console.error('Group settings load error:', error.message);
        return { ...defaults };
    }
}

let state = load();

function save() {
    try {
        fs.mkdirSync(DIR, { recursive: true });
        fs.writeFileSync(FILE, JSON.stringify(state, null, 2));
        return true;
    } catch (error) {
        console.error('Group settings save error:', error.message);
        return false;
    }
}

function getSettings
() {
    return { ...state };
}

function setSetting(name, value) {
    if (!Object.prototype.hasOwnProperty.call(defaults, name)) {
        return false;
    }

    const oldValue = state[name];
    state[name] = Boolean(value);

    if (!save()) {
        state[name] = oldValue;
        return false;
    }

    return true;
}

function menu() {
    return [
        '╭━━〔 👥 إعدادات المجموعات 〕━━╮',
        `│ الترحيب: ${state.welcome ? '✅' : '❌'}`,
        `│ وداع الأعضاء: ${state.goodbye ? '✅' : '❌'}`,
        `│ الإشعارات: ${state.notifications ? '✅' : '❌'}`,
        `│ تنبيهات الإشارة: ${state.mentionAlerts ? '✅' : '❌'}`,
        `│ الرد التلقائي: ${state.autoReply ? '✅' : '❌'}`,
        `│ ملخص المحادثات: ${state.summary ? '✅' : '❌'}`,
        '╰━━━━━━━━━━━━━━━━━━━━━━╯'
    ].join('\n');
}

module.exports = {
    getSettings,
    setSetting,
    menu
};
