const dialCodeMap = require('./dialCodeMap');
const TelegramBot = require('node-telegram-bot-api');
const fs = require('fs');
const fetch = require('node-fetch');
const path = require('path');
const config = require('./config');

const bot = new TelegramBot(config.token, { polling: true });

// ================= FILE LOAD =================
const grupFile = './groups.json';

let daftarGrup = fs.existsSync(grupFile)
  ? JSON.parse(fs.readFileSync(grupFile, 'utf8'))
  : [];

if (!fs.existsSync(grupFile)) {
  fs.writeFileSync(grupFile, JSON.stringify([]));
}

// ================= STATE =================
let isProcessing = false;
let delayOtp = 30000;
let sensorNomor = false;

// ================= COUNTRY DETECTOR =================
const getCountryFromNumber = (number) => {
  const clean = number.replace('+', '');

  const match = Object.entries(dialCodeMap)
    .sort((a, b) => b[0].length - a[0].length)
    .find(([code]) => clean.startsWith(code.replace('+', '')));

  if (match) {
    return {
      country: match[1],
      flag: "🌍"
    };
  }

  return {
    country: "Unknown",
    flag: "🌍"
  };
};

// ================= OTP =================
function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// ================= MESSAGE =================
function generateMessage(data) {
  const { flag, country, service, number, otp } = data;

  let displayNumber = number;

  if (sensorNomor) {
    displayNumber =
      number.slice(0, 4) + "*****" + number.slice(-4);
  }

  return `
\`\`\`${flag} NEW ${country} ${service} OTP RECEIVED\`\`\`
\`\`\`TIME: ${new Date().toLocaleString()}\`\`\`
\`\`\`COUNTRY: ${country}\`\`\`
\`\`\`SERVICE: ${service}\`\`\`
\`\`\`NUMBER: ${displayNumber}\`\`\`
\`\`\`OTP: ${otp}\`\`\`
`;
}

// ================= SEND =================
const sendOtpToGroup = async (message) => {
  const targets = [config.groupId, ...daftarGrup];

  for (const id of targets) {
    try {
      await bot.sendMessage(id, message, {
        parse_mode: 'Markdown'
      });
    } catch (err) {
      console.error("Send error:", id, err.message);
    }
  }
};

// ================= START =================
bot.onText(/\/start/, (msg) => {
  if (msg.chat.type !== 'private') return;

  bot.sendMessage(msg.chat.id, "🤖 Bot Active ✅", {
    reply_markup: {
      inline_keyboard: [
        [
          { text: "Channel", url: "https://t.me/RAHMANXOTP" },
          { text: "Group", url: "https://t.me/TOPHACKERBOY" }
        ]
      ]
    }
  });
});

// ================= GROUP ADD =================
bot.onText(/\/addidgrup (.+)/, (msg, match) => {
  if (msg.from.id !== config.ownerId) return;

  const id = parseInt(match[1]);
  if (!id) return;

  if (!daftarGrup.includes(id)) {
    daftarGrup.push(id);
    fs.writeFileSync(grupFile, JSON.stringify(daftarGrup, null, 2));
  }

  bot.sendMessage(msg.chat.id, `Added group: ${id}`);
});

// ================= GROUP DELETE =================
bot.onText(/\/delidgrup (.+)/, (msg, match) => {
  if (msg.from.id !== config.ownerId) return;

  const id = parseInt(match[1]);
  daftarGrup = daftarGrup.filter(g => g !== id);

  fs.writeFileSync(grupFile, JSON.stringify(daftarGrup, null, 2));

  bot.sendMessage(msg.chat.id, `Removed group: ${id}`);
});

// ================= SETTINGS =================
bot.onText(/\/setdelay (\d+)/, (msg, match) => {
  if (msg.from.id !== config.ownerId) return;

  delayOtp = parseInt(match[1]) * 1000;
  bot.sendMessage(msg.chat.id, `Delay set: ${delayOtp / 1000}s`);
});

bot.onText(/\/setsensornomor (on|off)/, (msg, match) => {
  if (msg.from.id !== config.ownerId) return;

  sensorNomor = match[1] === 'on';
  bot.sendMessage(msg.chat.id, `Sensor: ${sensorNomor}`);
});

// ================= STATUS =================
bot.onText(/\/status/, (msg) => {
  if (msg.from.id !== config.ownerId) return;

  bot.sendMessage(msg.chat.id, `
Status:
Processing: ${isProcessing}
Delay: ${delayOtp / 1000}s
Sensor: ${sensorNomor}
Groups: ${daftarGrup.length}
`);
});

// ================= FILE HANDLER =================
bot.on('document', async (msg) => {
  if (msg.from.id !== config.ownerId) return;
  if (isProcessing) return;

  isProcessing = true;

  try {
    const fileLink = await bot.getFileLink(msg.document.file_id);
    const res = await fetch(fileLink);
    const text = await res.text();

    const lines = text.split('\n').filter(Boolean);

    for (const line of lines) {
      const number = line.split('-')[0];

      const countryData = getCountryFromNumber(number);

      const data = {
        flag: countryData.flag,
        country: countryData.country,
        service: "service",
        number,
        otp: generateOtp()
      };

      const message = generateMessage(data);
      await sendOtpToGroup(message);

      await new Promise(r => setTimeout(r, delayOtp));
    }

  } catch (err) {
    console.error("File error:", err);
  }

  isProcessing = false;
});