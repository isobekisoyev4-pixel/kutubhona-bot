require('dotenv').config();
const fs = require('fs');
const { Bot } = require('grammy');
const { kitoblar, toplash, pdfManba } = require('./kitoblar');

const bot = new Bot(process.env.BOT_TOKEN || '');

// ---------- Yordamchi funksiyalar ----------
function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function kitobKarti(k) {
  return (
    `📖 <b>${escapeHtml(k.nom)}</b>\n\n` +
    `✍️ <b>Muallif:</b> ${escapeHtml(k.muallif)}\n` +
    `📅 <b>Yil:</b> ${k.yil}\n` +
    `🎭 <b>Janr:</b> ${escapeHtml(k.janr)}\n\n` +
    `📝 ${escapeHtml(k.tavsif)}`
  );
}

// Kitob kartasi + agar PDF boʻlsa «PDF olish» tugmasi
function kitobJavob(k) {
  const manba = pdfManba(k);
  const markup = manba
    ? {
        inline_keyboard: [
          [{ text: '📥 PDF olish', callback_data: `pdf:${k.slug}` }],
        ],
      }
    : undefined;
  const qoshimcha = manba ? '' : '\n\n📄 Ushbu kitobning PDFi hali qoʻshilmagan.';
  return { matn: kitobKarti(k) + qoshimcha, markup };
}

// PDF ni foydalanuvchiga yuborish (lokal fayl yoki URL)
async function pdfYubor(ctx, k) {
  const manba = pdfManba(k);
  if (!manba) {
    await ctx.reply(`«${k.nom}» uchun PDF hali qoʻshilmagan.`);
    return;
  }
  await ctx.reply('⏳ PDF yuborilmoqda...');
  try {
    if (manba.turi === 'fayl') {
      await ctx.replyWithDocument(fs.createReadStream(manba.manba), `${k.nom} — PDF`);
    } else {
      await ctx.replyWithDocument(manba.manba, `${k.nom} — PDF`);
    }
  } catch (e) {
    console.error('PDF yuborishda xato:', e);
    await ctx.reply('⚠️ PDF yuborishda xato yuz berdi. Iltimos, qayta urinib koʻring.');
  }
}

function royxatMatni(son = 10) {
  return kitoblar
    .slice(0, son)
    .map((k, i) => `${i + 1}. ${k.nom} — ${k.muallif}`)
    .join('\n');
}

const menyuTugmalari = {
  inline_keyboard: [
    [{ text: '📚 Kitob tavsiyasi', callback_data: 'kitob' }],
    [{ text: '📖 Barcha kitoblar', callback_data: 'roster' }],
    [{ text: '🕐 Hozirgi vaqt', callback_data: 'vaqt' }],
    [{ text: '🎲 Tasodifiy son', callback_data: 'tash' }],
    [{ text: '❓ Yordam', callback_data: 'help' }],
  ],
};

// ---------- /start — marhabatlashuv ----------
bot.command('start', async (ctx) => {
  const name = ctx.from.first_name;
  await ctx.reply(
    `Salom, ${name}! 👋\nMen kutubhona botiman — kitob nomini yozsangiz, sizga uning haqida ma'lumot beraman va PDFini yuboraman.\n\n` +
      'Masalan: <b>Oʻtgan kunlar</b> yoki <b>Aytmatov</b> yozing.\n\n' +
      'Boshlash uchun /buyruq yozing yoki quyidagi tugmani bosing:',
    {
      parse_mode: 'HTML',
      reply_markup: {
        inline_keyboard: [
          [
            { text: '📖 Menyu', callback_data: 'menu' },
            { text: '❓ Yordam', callback_data: 'help' },
          ],
        ],
      },
    }
  );
});

// ---------- /help — yordam ----------
bot.command('help', async (ctx) => {
  await ctx.reply(
    '❓ <b>Yordam</b>\n\n' +
      'Mening barcha buyruqlarim:\n\n' +
      '/start — botni ishga tushirish\n' +
      '/menu — asosiy menyu\n' +
      '/kitob — tasodifiy kitob tavsiyasi\n' +
      '/roster — barcha kitoblar roʻyxati\n' +
      '/pdf &lt;nom&gt; — kitobning PDFini yuborish\n' +
      '/vaqt — hozirgi vaqt\n' +
      '/tash — 1 dan 100 gacha tasodifiy son\n' +
      '/echo — yozgan matningizni takrorlaydi\n' +
      '/help — ushbu yordam\n\n' +
      '⭐ Asosiy imkoniyat: <b>kitob nomini</b> yoki <b>muallif ismini</b> yozing — men uni topib beraman!\n' +
      'Masalan: «Oq oviq», «Navoiy», «Don Kixot».',
    { parse_mode: 'HTML' }
  );
});

// ---------- /menu — asosiy menyu ----------
bot.command('menu', async (ctx) => {
  await ctx.reply('📖 <b>Asosiy menyu</b>', {
    parse_mode: 'HTML',
    reply_markup: menyuTugmalari,
  });
});

// ---------- /kitob — tasodifiy kitob ----------
bot.command('kitob', async (ctx) => {
  const k = kitoblar[Math.floor(Math.random() * kitoblar.length)];
  const javob = kitobJavob(k);
  await ctx.reply(`📚 <b>Bugungi tavsiya</b>\n\n${javob.matn}\n\nYana olish uchun yana /kitob yozing!`, {
    parse_mode: 'HTML',
    reply_markup: javob.markup,
  });
});

// ---------- /roster — barcha kitoblar ----------
bot.command('roster', async (ctx) => {
  await ctx.reply(
    `📖 <b>Barcha kitoblar</b> (${kitoblar.length} ta)\n\n${royxatMatni(99)}\n\n` +
      'Kitob haqida maʼlumot olish uchun uning nomini yozing!',
    { parse_mode: 'HTML' }
  );
});

// ---------- /pdf <nom> — PDF yuborish ----------
bot.command('pdf', async (ctx) => {
  const matn = ctx.message.text.replace(/^\/pdf(\s|$)/, '').trim();
  if (!matn) {
    await ctx.reply('Kitob nomini yozing: /pdf Oʻtgan kunlar');
    return;
  }
  const k = toplash(matn);
  if (!k) {
    await ctx.reply(`«${escapeHtml(matn)}» nomli kitobni topa olmadim. /roster yozing.`, {
      parse_mode: 'HTML',
    });
    return;
  }
  await pdfYubor(ctx, k);
});

// ---------- /vaqt — hozirgi vaqt ----------
bot.command('vaqt', async (ctx) => {
  const hozir = new Date().toLocaleString('uz-UZ', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'Asia/Tashkent',
  });
  await ctx.reply(`🕐 Hozirgi vaqt (Toshkent): <b>${hozir}</b>`, { parse_mode: 'HTML' });
});

// ---------- /tash — tasodifiy son ----------
bot.command('tash', async (ctx) => {
  const n = Math.floor(Math.random() * 100) + 1;
  await ctx.reply(`🎲 Tash tashildi: <b>${n}</b>`, { parse_mode: 'HTML' });
});

// ---------- /echo — matn takrorlash ----------
bot.command('echo', async (ctx) => {
  const matn = ctx.message.text.replace(/^\/echo(\s|$)/, '').trim();
  if (!matn) {
    await ctx.reply('Iltimos, matn yozing: /echo salom');
    return;
  }
  await ctx.reply(`📢 Siz dedingiz: «${matn}»`);
});

// ---------- Inline tugma bosilganda ----------
// Xabarni yangilash yordamchisi: agar tahrirlab bo'lmasa (masalan, tugma
// takror bosilgan va matn o'zgarmagan — "message is not modified"),
// boshqa xatolarda esa yangi xabar yuboriladi. Har doim javob beriladi.
async function xabarYangila(ctx, matn, markup) {
  try {
    await ctx.editMessageText(matn, {
      parse_mode: 'HTML',
      reply_markup: markup,
    });
  } catch (e) {
    const tavsif = (e && e.description) || '';
    const notModified = tavsif.includes('not modified');
    const notFound = tavsif.includes('Message to edit not found');
    if (!notModified && !notFound) {
      // Tahrirlab bo'lmadi (boshqa sabab) — yangi xabar yuboramiz
      try {
        await ctx.reply(matn, { parse_mode: 'HTML', reply_markup: markup });
      } catch (_) {
        // javob yuborilmadi — xato bot.catch orqali konsolda ko'rinadi
      }
    }
    // "not modified" — tugma takror bosilgan, hech narsa qilish shart emas
  }
  await ctx.answerCallbackQuery();
}

bot.callbackQuery(/^menu$/, (ctx) =>
  xabarYangila(ctx, '📖 <b>Asosiy menyu</b>', menyuTugmalari)
);

bot.callbackQuery(/^kitob$/, (ctx) => {
  const k = kitoblar[Math.floor(Math.random() * kitoblar.length)];
  const javob = kitobJavob(k);
  return xabarYangila(ctx, `📚 <b>Kitob tavsiyasi</b>\n\n${javob.matn}`, javob.markup);
});

bot.callbackQuery(/^roster$/, (ctx) =>
  xabarYangila(
    ctx,
    `📖 <b>Barcha kitoblar</b> (${kitoblar.length} ta)\n\n${royxatMatni(99)}\n\n` +
      'Kitob haqida maʼlumot olish uchun uning nomini yozing!'
  )
);

bot.callbackQuery(/^vaqt$/, (ctx) => {
  const hozir = new Date().toLocaleString('uz-UZ', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'Asia/Tashkent',
  });
  return xabarYangila(ctx, `🕐 Hozir: <b>${hozir}</b> (Toshkent)`);
});

bot.callbackQuery(/^tash$/, (ctx) => {
  const n = Math.floor(Math.random() * 100) + 1;
  return xabarYangila(ctx, `🎲 Tash tashildi: <b>${n}</b>`);
});

bot.callbackQuery(/^help$/, (ctx) =>
  xabarYangila(
    ctx,
    '❓ <b>Yordam</b>\n\n' +
      '/start — botni ishga tushirish\n' +
      '/menu — asosiy menyu\n' +
      '/kitob — kitob tavsiyasi\n' +
      '/roster — barcha kitoblar\n' +
      '/pdf &lt;nom&gt; — PDF olish\n' +
      '/vaqt — hozirgi vaqt\n' +
      '/tash — tasodifiy son\n' +
      '/echo — matn takrorlash\n' +
      '/help — yordam\n\n' +
      '⭐ Kitob nomini yoki muallif ismini yozing — men topib beraman!'
  )
);

// «📥 PDF olish» tugmasi
bot.callbackQuery(/^pdf:(.+)$/, async (ctx) => {
  const slug = ctx.callbackQuery.data.slice(4);
  const k = kitoblar.find((x) => x.slug === slug);
  if (!k || !pdfManba(k)) {
    await ctx.answerCallbackQuery('PDF hali mavjud emas');
    return;
  }
  await ctx.answerCallbackQuery();
  await pdfYubor(ctx, k);
});

// ---------- Boshqa matn xabarlari — KITOB QIDIRUVI ----------
bot.on('message:text', async (ctx) => {
  const matn = ctx.message.text;
  if (matn.startsWith('/')) {
    await ctx.reply(`Nomaʼlum buyruq: «${escapeHtml(matn)}»\nYordam uchun /help yozing.`, {
      parse_mode: 'HTML',
    });
    return;
  }

  // Foydalanuvchi kitob nomini yozgan bo'lishi mumkin — qidiramiz
  const topildi = toplash(matn);
  if (topildi) {
    const javob = kitobJavob(topildi);
    await ctx.reply(javob.matn, {
      parse_mode: 'HTML',
      reply_markup: javob.markup,
    });
    return;
  }

  // Topilmadi — ro'yxatni taklif qilamiz
  await ctx.reply(
    `🔍 «${escapeHtml(matn)}» nomli kitobni topa olmadim.\n\n` +
      `Roʻyxatdagi kitoblar:\n${royxatMatni(8)}\n\n` +
      'Toʻliq roʻyxat uchun /roster yozing yoki kitob nomini qayta yozib koʻring.',
    { parse_mode: 'HTML' }
  );
});

// ---------- Ishga tushirish ----------
bot.catch((err) => {
  console.error('Bot xatosi:', err);
});

// To'g'ridan-to'g'ri `node bot.js` orqali ishga tushirilsa faqat
if (require.main === module) {
  bot.start();
}

module.exports = bot;
