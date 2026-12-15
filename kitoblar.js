// Kitoblar bazasi — barcha qidiruv va PDF mantiqi shu yerda.
// Yangi kitob qo'shish: ro'yxatga obyektni qo'shing (slug — fayl nomi).
// PDF qo'shish: pdf/<slug>.pdf faylni joylashtiring YOKI quyida pdf: "https://..." yozing.
const fs = require('fs');
const path = require('path');

const kitoblar = [
  {
    slug: "otgan-kunlar",
    nom: "Oʻtgan kunlar",
    muallif: "Abdulla Qodiriy",
    yil: 1923,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Oʻzbek adabiyotidagi birinchi buyuk psixologik roman. Iymon va Zuhra qissasi orqali qadimiy va yangi dunyoning toʻqnashuvi tasvirlangan.",
  },
  {
    slug: "oq-oviq",
    nom: "Oq oviq",
    muallif: "Chingiz Aytmatov",
    yil: 1960,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Yoshlik doʻstligi, mehr va qadrga sazovor boʻlmagan sevgi haqidagi goʻzal qissa. Qishloq hayoti va insoniy qiymatlar chekchasi.",
  },
  {
    slug: "oq-olaj",
    nom: "Oq olaj",
    muallif: "Chingiz Aytmatov",
    yil: 1965,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Qishloq muallimi va qizlar taqdirini bagʻrigan ijod. Oq olaj — insoniyat va mehrning ramzi.",
  },
  {
    slug: "yulduzli-tun",
    nom: "Yulduzli tun",
    muallif: "Chingiz Aytmatov",
    yil: 1964,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Urush va tinchlik davrida yoshlar doʻstligi va mehr haqidagi romantik asar.",
  },
  {
    slug: "kelinning-sovgasi",
    nom: "Kelinning sovgʻasi",
    muallif: "Chingiz Aytmatov",
    yil: 1968,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Oila, mehr va qadriyatlar haqidagi samimiy qissa. Qishloq hayotining isitib turuvchi ranglari.",
  },
  {
    slug: "baxt",
    nom: "Baxt",
    muallif: "Chingiz Aytmatov",
    yil: 1972,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Baxt izlanishi haqidagi chuqur fikrli asar. Inson qalbiga yoʻl ochadi.",
  },
  {
    slug: "iymon-quadugi",
    nom: "Iymon qudugʻi",
    muallif: "Leyla Xudaybergenova",
    yil: 1982,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Zamonaviy oʻzbek romanlarining eng yiriklardan biri. Iymon, mehr va qadriyatlar haqidagi katta qissa.",
  },
  {
    slug: "xamsa",
    nom: "Xamsa",
    muallif: "Alisher Navoiy",
    yil: "15-asr",
    janr: "Shiʼr",
    pdf: null,
    tavsif:
      "Besh qismli doston — Navoiyning sheʼriy merosining shuholari. Tillar shohi ijodining poydevori.",
  },
  {
    slug: "qutadgu-bilig",
    nom: "Qutadgʻu bilig",
    muallif: "Yusuf Xas ibn Adam",
    yil: 1070,
    janr: "Shiʼr",
    pdf: null,
    tavsif:
      "Oʻzbek adabiyotining eng qadimiy dostoniy asari. Hikmat, axloq va boshqaruv haqidagi qoʻshiq.",
  },
  {
    slug: "al-qonun-at-tibbiy",
    nom: "Al-Qonun at-tibbiy",
    muallif: "Abu Ali ibn Sino",
    yil: 1025,
    janr: "Tibbiyot",
    pdf: null,
    tavsif:
      "Tibbiyot ilmin poydevor qoʻygan buyuk asar. Asrlar davomida dunyo tibbiyotiga oʻqituvchi boʻlib xizmat qildi.",
  },
  {
    slug: "zij-i-sultoni",
    nom: "Zij-i Sultoni",
    muallif: "Ulugʻbek",
    yil: 1437,
    janr: "Astronomiya",
    pdf: null,
    tavsif:
      "Ulugʻbek rasadxonasida olingan aniq kuzatuvlar asosidagi yulduzlar katalogi. Oʻrta asr astronomiyasining shuholari.",
  },
  {
    slug: "shohname",
    nom: "Shohname",
    muallif: "Firdavsi",
    yil: "10-asr",
    janr: "Doston",
    pdf: null,
    tavsif:
      "Eron xalqining milliy destoni. Qadimiy davrdan boshlab shohlar qissalari haqidagi ulugʻvor asar.",
  },
  {
    slug: "boburnoma",
    nom: "Boburnoma",
    muallif: "Zahiriddin Muhammad Bobur",
    yil: "15-asr",
    janr: "Xotiralar",
    pdf: null,
    tavsif:
      "Boburning oʻz qalamiga yozgan xotiralari. Oʻrta Osiyo tarixi haqidagi eng ishonchli tarixiy manba.",
  },
  {
    slug: "guliston",
    nom: "Guliston",
    muallif: "Abdurrahman Jomi",
    yil: 1491,
    janr: "Shiʼr",
    pdf: null,
    tavsif:
      "Jami ijodining oltin namunasi — 99 qissadan iborat hikmatli asar.",
  },
  {
    slug: "samarqand-qalbi",
    nom: "Samarqand qalbi",
    muallif: "Furqat",
    yil: 1990,
    janr: "Bolalar uchun",
    pdf: null,
    tavsif:
      "Samarqand shahri va uning qadimiy merosini bolalar tilida soʻzlagan samimiy asar.",
  },
  {
    slug: "murod",
    nom: "Murod",
    muallif: "Zafar Gʻaniyev",
    yil: 1988,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Zamonaviy oʻzbek prozasining namunas. Insoniy qiymatlar va tanlovlarning ogʻir paytlari haqida.",
  },
  {
    slug: "don-kixot",
    nom: "Don Kixot",
    muallif: "Miguel de Servantes",
    yil: 1605,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Dunyo adabiyotining klassik asari. Orta asr shiori va hayot orasidagi koʻp qiziqarli qissa.",
  },
  {
    slug: "orgulluq-va-oldirish",
    nom: "Orgulluq va oldirish",
    muallif: "Jane Ostin",
    yil: 1813,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Dunyo adabiyotining eng mashhur romani. Mehr, tushunish va oʻzini bilish haqidagi abadiy asar.",
  },
  {
    slug: "mehrobdan-chayon",
    nom: "Mehrobdan chayon",
    muallif: "Abdulla Qodiriy",
    yil: 1926,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Qodiriyning eng mashhur romani. Iymon va Zuhra oʻrtasidagi sevgi qissasi orqali qadimiy dunyoning qulashi tasvirlangan.",
  },
  {
    slug: "obid-ketmon",
    nom: "Obid ketmon",
    muallif: "Abdulla Qodiriy",
    yil: 1925,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Qishloq hayoti va ijtimoiy oʻzgarishlar haqidagi asar. Obidning qismati orqali yangi zamonning tanlovlari ochiladi.",
  },
  {
    slug: "kecha-va-kunduz",
    nom: "Kecha va kunduz",
    muallif: "Choʻlpon",
    yil: 1926,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Choʻlponning yagona romani. Yoshlik, mehr va hayot haqidagi qisqa, lekin taʼsirli qissa.",
  },
  {
    slug: "sarob",
    nom: "Sarob",
    muallif: "Said Ahmad",
    yil: 1940,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Urush yillari qishloq hayoti va insoniy qiymatlar haqidagi asar. Sarob — umid va mehrning ramzi.",
  },
  {
    slug: "ufq",
    nom: "Ufq (trilogiya)",
    muallif: "Said Ahmad",
    yil: 1955,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Said Ahmadning uch qismli katta romani. Yangi davr insoni va uning qalbi haqidagi chuqur asar.",
  },
  {
    slug: "jimjitlik",
    nom: "Jimjitlik",
    muallif: "Said Ahmad",
    yil: 1937,
    janr: "Hikoya",
    pdf: null,
    tavsif:
      "Qishloq hayoti va insoniy munaqabat haqidagi yurakdan yozilgan hikoya.",
  },
  {
    slug: "yulduzli-tunlar",
    nom: "Yulduzli tunlar",
    muallif: "Pirimqul Qodirov",
    yil: 1956,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Urush va tinchlik davrida yoshlarning mehr va doʻstligi haqidagi romantik asar.",
  },
  {
    slug: "avlodlar-dovoni",
    nom: "Avlodlar dovoni",
    muallif: "Pirimqul Qodirov",
    yil: 1959,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Avloddan-avlodga oʻtadigan mehr va qadriyatlar haqidagi asar. Oila va jamiyat haqidagi chuqur qissa.",
  },
  {
    slug: "ulugbek-xazinasi",
    nom: "Ulugʻbek xazinasi",
    muallif: "Odil Yoqubov",
    yil: 2005,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Zamonaviy oʻzbek prozasining namunas. Tarixiy meros va zamonaviy insoniy tanlovlar haqidagi asar.",
  },
  {
    slug: "diyana",
    nom: "Diyana",
    muallif: "Odil Yoqubov",
    yil: 2008,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Mehr, sevgi va qismat haqidagi samimiy qissa. Odil Yoqubovning yurakdan yozilgan asari.",
  },
  {
    slug: "kohna-dunyo",
    nom: "Köhna dunyo",
    muallif: "Odil Yoqubov",
    yil: 2010,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Qadimiy va yangi dunyoning toʻqnashuvi haqidagi asar. Tarixiy va insoniy munaqabatlar chekchasi.",
  },
  {
    slug: "ikki-eshik-orasi",
    nom: "Ikki eshik orasi",
    muallif: "Oʻtkir Hoshimov",
    yil: 1972,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Oʻtkir Hoshimovning mashhur romani. Insoniy qiymatlar va tanlovlar haqidagi chuqur asar.",
  },
  {
    slug: "dunyoning-ishlari",
    nom: "Dunyoning ishlari",
    muallif: "Oʻtkir Hoshimov",
    yil: 1975,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Hayot, mehr va qismat haqidagi asar. Dunyoning turli qismlari orqali insoniy haqiqat ochiladi.",
  },
  {
    slug: "tushda-kechgan-umrlar",
    nom: "Tushda kechgan umrlar",
    muallif: "Oʻtkir Hoshimov",
    yil: 1985,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Hayot va tush orasidagi chekchada oʻtgan umrlar haqidagi asar. Oʻtkir Hoshimovning psixologik romani.",
  },
  {
    slug: "shum-bola",
    nom: "Shum bola",
    muallif: "Gʻafur Gʻulom",
    yil: 1936,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Gʻafur Gʻulomning yoshlik davri asari. Qishloq hayoti va insoniy munaqabat haqidagi qissa.",
  },
  {
    slug: "sariq-devni-minib",
    nom: "Sariq devni minib",
    muallif: "Xudoyberdi Toʻxtaboyev",
    yil: 1982,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Zamonaviy oʻzbek prozasining namunas. Insoniy qiymatlar va tanlovlar haqidagi asar.",
  },
  {
    slug: "shirin-qovunlar-mamlakati",
    nom: "Shirin qovunlar mamlakati",
    muallif: "Xudoyberdi Toʻxtaboyev",
    yil: 1985,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Qishloq hayoti va mehr haqidagi samimiy asar. Shirin qovunlar — baxt va umidning ramzi.",
  },
  {
    slug: "mangu-emas-bir-kun-ham",
    nom: "Mangu emas bir kun ham...",
    muallif: "Oʻtkir Hoshimov",
    yil: 1992,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Hayotning qisqa va koʻp maʼnoli paytlari haqidagi asar. Oʻtkir Hoshimovning soʻnggi davr asari.",
  },
  {
    slug: "navoiy",
    nom: "Navoiy",
    muallif: "Oybek",
    yil: 1946,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Buyuk shoir Alisher Navoiyning hayoti va ijodi haqidagi tarixiy roman. Tillar shohining qalbi haqida.",
  },
  {
    slug: "qutlug-qon",
    nom: "Qutlugʻ qon",
    muallif: "Oybek",
    yil: 1931,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Oybekning yoshlik davri asari. Qishloq hayoti va yangi davr haqidagi qissa.",
  },
  {
    slug: "mening-ogrigina-bolam",
    nom: "Mening oʻgʻrigina bolam",
    muallif: "Gʻafur Gʻulom",
    yil: 1934,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Ota va farat haqidagi samimiy asar. Gʻafur Gʻulomning yurakdan yozilgan romani.",
  },
  {
    slug: "toshkentliklar",
    nom: "Toshkentliklar",
    muallif: "Neʼmat Aminov",
    yil: 1974,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Toshkent shahri va uning odamlari haqidagi asar. Shahar hayotining rangli tasviri.",
  },
  {
    slug: "yulduzlar-mangu-yonadi",
    nom: "Yulduzlar mangu yonadi",
    muallif: "Togʻay Murod",
    yil: 1976,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Mehr va umid haqidagi asar. Yulduzlar — mangu mehrning ramzi.",
  },
  {
    slug: "otamdan-qolgan-dalalar",
    nom: "Otamdan qolgan dalalar",
    muallif: "Togʻay Murod",
    yil: 1978,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Ota va farat, vatan va mehr haqidagi samimiy asar. Dala — umid va mehrning ramzi.",
  },
  {
    slug: "oydinda-yurgan-odamlar",
    nom: "Oydinda yurgan odamlar",
    muallif: "Togʻay Murod",
    yil: 1980,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Hayot va mehr haqidagi asar. Oy — mehr va umidning ramzi.",
  },
  {
    slug: "bu-dunyoda-olib-bolmaydi",
    nom: "Bu dunyoda oʻlib boʻlmaydi",
    muallif: "Togʻay Murod",
    yil: 1982,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Hayot va qismat haqidagi asar. Bu dunyoda oʻlib boʻlmaydi — mehr va umid mangu.",
  },
  {
    slug: "lola-zor",
    nom: "Lola zor",
    muallif: "Murod Muhammad Doʻst",
    yil: 1975,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Mehr va sevgi haqidagi asar. Lola — mehr va umidning ramzi.",
  },
  {
    slug: "galatepa-voqealari",
    nom: "Galatepa voqealari",
    muallif: "Murod Muhammad Doʻst",
    yil: 1978,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Qishloq hayoti va insoniy munaqabat haqidagi asar. Galatepa — mehr va umidning ramzi.",
  },
  {
    slug: "daftar-hoshiyasidagi-bitiklar",
    nom: "Daftar hoshiyasidagi bitiklar",
    muallif: "Oʻtkir Hoshimov",
    yil: 1995,
    janr: "Roman",
    pdf: null,
    tavsif:
      "Hayot va mehr haqidagi asar. Oʻtkir Hoshimovning soʻnggi davr asari.",
  },
];

// Matnni normallashtirish: kichik harflar, oʻ/gʻ belgilarini birlashtirish,
// iqtiboslar va belgilarini olib tashlash — qidiruv oson boʻlishi uchun.
function norm(s) {
  return String(s)
    .toLowerCase()
    .replace(/['ʻ’ʼ`]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Foydalanuvchi yozgan matn boʻyicha kitob topish:
// 1) aniq nom  2) nomning ichida  3) muallif ismida
function toplash(matn) {
  const q = norm(matn);
  if (!q) return null;
  let top = kitoblar.find((k) => norm(k.nom) === q);
  if (top) return top;
  top = kitoblar.find((k) => norm(k.nom).includes(q));
  if (top) return top;
  top = kitoblar.find((k) => norm(k.muallif).includes(q));
  if (top) return top;
  return null;
}

// Kitobning PDF manbasini topish:
// 1) lokal fayl: pdf/<slug>.pdf  2) pdf: "https://..." maydoni
// Topilmasa null qaytaradi.
function pdfManba(k) {
  const local = path.join(__dirname, "pdf", `${k.slug}.pdf`);
  if (fs.existsSync(local)) {
    return { turi: "fayl", manba: local, nom: `${k.slug}.pdf` };
  }
  if (k.pdf && /^https?:\/\//i.test(k.pdf)) {
    return { turi: "url", manba: k.pdf, nom: k.nom };
  }
  return null;
}

module.exports = { kitoblar, toplash, pdfManba };
