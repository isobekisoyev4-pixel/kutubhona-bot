// Mock test: Api.prototype'ni patchlab, callback query oqimini sinaymiz
process.env.BOT_TOKEN = '123:TEST';
const { Api } = require('grammy');
const bot = require('./bot');
bot.botInfo = { id: 123, is_bot: true, first_name: 'TestBot' };

// grammY har update uchun yangi Api yaratadi — shuning uchun prototype'ni patchlaymiz
const calls = [];
const orig = {};
for (const m of ['sendMessage', 'editMessageText', 'editMessageTextInline', 'answerCallbackQuery', 'sendDocument']) {
  orig[m] = Api.prototype[m];
  Api.prototype[m] = async (...args) => {
    calls.push(m);
    return {};
  };
}

const baseMsg = {
  message_id: 100,
  date: Math.floor(Date.now() / 1000),
  chat: { id: 1, type: 'private', first_name: 'Ali' },
  from: { id: 1, is_bot: false, first_name: 'Ali' },
};

const cbUpdate = (id, data) => ({
  update_id: id,
  callback_query: {
    id: `cb${id}`,
    from: baseMsg.from,
    chat_instance: 'ci1',
    data,
    message: baseMsg,
  },
});

let xatolar = 0;
async function sinov(nomi, update) {
  calls.length = 0;
  try {
    await bot.handleUpdate(update);
    console.log(`✅ ${nomi} -> ${calls.join(', ') || '(hech qanday API chaqiruvi)'}`);
  } catch (e) {
    xatolar++;
    console.log(`❌ ${nomi} -> XATO: ${e.message}`);
  }
}

(async () => {
  await sinov('/start', { update_id: 1, message: { ...baseMsg, text: '/start' } });
  await sinov('menu tugmasi', cbUpdate(2, 'menu'));
  await sinov('help tugmasi', cbUpdate(3, 'help'));
  await sinov('kitob tugmasi', cbUpdate(4, 'kitob'));
  await sinov('roster tugmasi', cbUpdate(5, 'roster'));
  await sinov('vaqt tugmasi', cbUpdate(6, 'vaqt'));
  await sinov('tash tugmasi', cbUpdate(7, 'tash'));
  await sinov('kitob nomi (Oʻtgan kunlar)', { update_id: 8, message: { ...baseMsg, text: 'Oʻtgan kunlar' } });
  await sinov('nomaʼlum matn', { update_id: 9, message: { ...baseMsg, text: 'salom' } });
  console.log(xatolar === 0 ? '\n🎉 BARCHA SINOV OʻTDI' : `\n⚠️ ${xatolar} ta xato bor`);
  process.exit(xatolar === 0 ? 0 : 1);
})();
