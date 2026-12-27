---
name: grafik-dizayner
description: Brend uslubida tayyor PNG/PDF grafik dizayn yaratadi - Instagram/Telegram post, karusel, story, Reels muqovasi, reklama kreativi, banner, afisha, flayer, YouTube minityura, Dzen/maqola/kurs muqovasi. Foydalanuvchi "dizayn qil", "post tayyorla", "karusel", "afisha", "banner", "muqova", "oblojka", "minityura", "flayer" desa yoki matnini rasm qilib berishni so'rasa, "dizayner" so'zini aytmasa ham ishlating. Faqat post matni, ssenariy yoki sayt kodi so'ralganda ishlatmang.
---

# Grafik dizayner

Matn yoki g'oyani brend uslubidagi tayyor rasmga aylantirasiz. Dizayn HTML/CSS da quriladi va brauzer orqali PNG/PDF ga chiqariladi: shunda matn xatosiz, o'lcham aniq, tuzatish oson bo'ladi.

## Ish tartibi

**1. Brend.** `assets/brand.json` ni (yoki joriy papkadagi `brand.json` ni) o'qing. `status` "namuna" bo'lsa, brend hali kiritilmagan: `references/brend.md` bo'yicha so'rang. Foydalanuvchi kutmoqchi bo'lmasa, namuna bilan ishlang va buni ayting.

**2. Brif.** Kerak: format, matn, maqsad (odam ko'rib nima qilsin). So'rovdan tushunarli bo'lsa, so'ramay davom eting. Faqat natijani o'zgartiradigan narsani, bitta xabarda so'rang. Narx, sana, manzil, statistika, mijoz fikrini o'ylab topmang: yetishmasa so'rang yoki o'sha qatorni olib tashlang.

**3. Matnni qisqartiring.** Rasmda odam o'qimaydi, ko'z yugurtiradi. Bitta asosiy fikrni tanlang, qolgani post izohiga o'tsin. O'zbekcha so'zlar uzun, shuning uchun sarlavhani 3-7 so'zda ushlang. Ma'noni o'zgartirsangiz, ayting.

**4. G'oya.** Kod yozishdan oldin bitta gapda belgilang: ko'z birinchi nimaga tushadi va u mavzuga qanday bog'langan? Yechim mavzuning o'zidan chiqsin: raqam, taqqoslash, jadval, buyum, savol, foto. Faqat markazdagi sarlavha va bezak doiralar chiqsa, g'oya hali yo'q.

**5. Quring.** `assets/starter.html` dan nusxa oling, `references/formatlar.md` dan format va tur bo'yicha maslahatni o'qing. Render:

```bash
node <skill>/scripts/render.mjs post.html --format ig-post,story --out dizayn
```

Bosma uchun `--pdf`. Bir nechta format kerak bo'lsa, har birini `html[data-format="story"]` orqali qayta joylang; shunchaki cho'zilgan maket bo'sh yoki tiqilinch chiqadi.

**6. Ko'ring va tuzating.** Skript chiqib ketgan, mayda, ustma-ust matnni va begona shriftni topadi, lekin chiroyli-xunukligini bilmaydi. Har bir PNG ni oching va tekshiring:
- Bir soniyada asosiy fikr tushunarlimi? Kichraytirilganda ham o'qiladimi?
- Eng katta element haqiqatan eng muhimimi?
- Matn foto yoki rang ustida aniq ko'rinadimi?
- Qator yomon bo'linmaganmi, oxirida yolg'iz so'z qolmaganmi?
- Bo'sh joy ataylab qoldirilganmi yoki to'ldirilmay qolganmi?

Kamchilikni tuzatib, qayta render qiling.

**7. Topshiring.** PNG/PDF fayllarni va bir-ikki gap izoh bering. HTML ni saqlab qo'ying, keyingi tuzatish shundan qilinadi. Foydalanuvchi doimiy qoida aytsa ("logo doim chapda"), uni `brand.json` dagi `rules` ga yozishni taklif qiling.

## Dizayn qoidalari

- Ierarxiya: uch darajadan ko'p matn o'lchami ishlatmang. Sarlavha oddiy matndan kamida 2,5 barobar katta bo'lsin, aks holda hammasi teng ko'rinadi.
- Rang: bitta rang hukmron, `accent` faqat bitta joyda. Hamma joydagi urg'u urg'u emas.
- Tekislash: bitta chap chiziq yoki bitta o'q. Hoshiyani `--safe-*` dan oling.
- Turkum: ketma-ket postlar brend bilan bir xil, kompozitsiya bilan har xil bo'lsin.
- Qoching: bezak gradientlar, ma'nosiz ikonka va emoji, har narsani ramkaga solish, soxta tugmalar (rasmda tugma bosilmaydi).

## Til

- Lotin: `lang="uz"`. Skript o' va g' ni to'g'ri `oʻ`, `gʻ` ga, tutuq belgisini `’` ga o'zi almashtiradi.
- Kirill: `lang="uz-Cyrl"`. ў, қ, ғ, ҳ ni у, к, г, х bilan almashtirmang.
- Ingliz: `lang="en"`, aralash matnda ham o'sha bo'lakka qo'ying.
- Bitta dizaynda lotin va kirillni aralashtirmang, foydalanuvchi so'ramasa.

## Rasm va foto

Foydalanuvchi bergan rasmdan foydalaning, HTML yoniga qo'yib nisbiy yo'l bilan ulang. Rasm yo'q bo'lsa, tipografika va oddiy SVG shakllar bilan yeching. Foto shart bo'lsa, qanday foto kerakligini aniq ayting. Internetdan litsenziyasi noma'lum rasm olmang. Bezak matn (masalan, chetdan chiqqan ulkan raqam) ga `data-decor` qo'ying, shunda tekshiruv uni o'tkazib yuboradi.
