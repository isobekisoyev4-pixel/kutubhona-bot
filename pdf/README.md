# PDF papkasi

Kitobning PDFini botga qo'shish uchun shu papkaga fayl joylashtiring.
Fayl nomi kitobning `slug` qiymatiga mos bo'lishi kerak (kitoblar.js da ko'rsatilgan):

| Kitob                | Fayl nomi              |
|----------------------|------------------------|
| Oʻtgan kunlar        | otgan-kunlar.pdf       |
| Oq oviq              | oq-oviq.pdf            |
| Oq olaj              | oq-olaj.pdf            |
| Yulduzli tun         | yulduzli-tun.pdf       |
| Kelinning sovgʻasi   | kelinning-sovgasi.pdf  |
| Baxt                 | baxt.pdf               |
| Iymon qudugʻi        | iymon-quadugi.pdf      |
| Xamsa                | xamsa.pdf              |
| Qutadgʻu bilig       | qutadgu-bilig.pdf      |
| Al-Qonun at-tibbiy   | al-qonun-at-tibbiy.pdf |
| Zij-i Sultoni        | zij-i-sultoni.pdf      |
| Shohname             | shohname.pdf           |
| Boburnoma            | boburnoma.pdf          |
| Guliston             | guliston.pdf           |
| Samarqand qalbi      | samarqand-qalbi.pdf    |
| Murod                | murod.pdf              |
| Don Kixot            | don-kixot.pdf          |
| Orgulluq va oldirish | orgulluq-va-oldirish.pdf |

Fayl qo'shildi — bot avtomatik «📥 PDF olish» tugmasini ko'rsatadi.

## Qanday PDF olish mumkin (qonuniy manbalar)

- **Havo huquqi tugagan asarlar** (Navoiy, Ibn Sino, Firdavsi, Ulugʻbek, Jomi,
  Servantes, Jane Ostin va boshqalar) — Internet Archive, Project Gutenberg va
  boshqa ochiq arxivlardan bepul va qonuniy yuklab olish mumkin.
- **Zamonaviy asarlar** (Aytmatov, Qodiriy, Xudaybergenova va h.k.) — muallif yoki
  nashriyod ruxsat bergan qonuniy nushalarni qo'shing.
- **URL orqali** — kitoblar.js da kitobning `pdf` maydoniga qonuniy havola yozish
  ham mumkin (masalan, ochiq arxivdagi havola).

## Eslatma (deploy uchun)

Lokal rejimda (`npm start`) shu papkadagi fayllar ishlaydi.
Vercel'da serverless funksiya faqat `api/` papka va uning yonidagi
kodni olib ketadi — shu sababli production'da PDF uchun **URL** usuli
eng ishonchli (kitoblar.js da `pdf: "https://..."` yozing).
