# Kirill Ustasi — Ruscha ko‘r-ko‘rona yozish treneri

React, TypeScript va Tailwind CSS yordamida noldan ruscha (ЙЦУКЕН / Kirill) klaviaturada ko‘r-ko‘rona (touch typing) yozishni bosqichma-bosqich o‘rgatadigan zamonaviy, interaktiv web-ilova.

## Asosiy imkoniyatlar

- **Bosqichma-bosqich 20 ta dars:** Asosiy qator (`А`, `О`, `В`, `Л`, `Ы`, `Д`, `Ф`, `Ж`, `П`, `Р`), yuqori qator (`К`, `Е`, `Н`, `Г`, `У`, `Ш`, `Ц`, `Щ`, `Й`, `З`, `Х`, `Ъ`), pastki qator (`М`, `И`, `Т`, `Ь`, `С`, `Б`, `Ч`, `Ю`, `Я`), hamda alifbo yakunlangandan so‘ng (`11–20-darslar`) har biri 40 ta so‘zdan iborat kundalik so‘zlar, tinish belgilari, raqamlar va mavzuli tezlik matnlari.
- **Smart Klaviatura Mapping (`event.code`):** Kompyuterda klaviatura tili inglizcha yoki o‘zbekchada turgan bo‘lsa ham, tugmalar avtomatik ruscha ЙЦУКЕН harflari sifatida qabul qilinadi.
- **Interaktiv Vizual Klaviatura va Barmoq Ko‘rsatkichlari:** Har bir tugma barmoq rang zonalariga bo‘lingan, navbatdagi tugma va kerakli `Shift` tugmasi yorqin ajratiladi, ekranda esa qaysi barmoq bilan bosish kerakligi haqida matnli va vizual qo‘llanma ko‘rsatiladi.
- **Web Audio API ovoz effekti:** Tashqi audio fayllarsiz mexanik tugma bosish, xato va yakunlash ovozlari (ovozni o‘chirib-yoqish tugmasi bilan).
- **Jonli statistika va `localStorage`:** WPM, aniqlik (`Accuracy %`), xatolar soni, dars progress bari va 1–3 yulduzcha baholi yakuniy natijalar modali.

## Ishga tushirish

```bash
npm install
npm run dev
```

## Build va tekshiruv

```bash
npm run build
npm run lint
```
