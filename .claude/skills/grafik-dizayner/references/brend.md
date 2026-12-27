# Brendni sozlash

Foydalanuvchidan bir marta so'raladi, keyin hamma dizaynda ishlatiladi.

So'rang: brend nomi va akkaunt; logo (SVG yoki shaffof PNG); ranglar (HEX, yoki logo/sayt/namunadan oling); shriftlar; ohang; taqiqlar ("qizil ishlatilmasin" kabi).

`assets/brand.json` ni to'ldiring va `status` ni `"tayyor"` qiling. Skill papkasiga yozib bo'lmasa, loyihada `brand.json` yarating: skript joriy papkadagisini birinchi oladi. Fayl yo'llari `brand.json` turgan papkaga nisbatan yoziladi.

- Ranglar: `ink` asosiy matn, `primary` asosiy brend rangi, `accent` faqat bitta muhim joy uchun. `onPrimary` va `onAccent` shu fon ustidagi matn rangi. Oddiy matn va fon kontrasti kamida 4.5:1 bo'lsin.
- Logo: HTML ichida `content: var(--logo)` yoki `background: var(--logo) center/contain no-repeat`; to'q fonda `--logo-on-dark`. Logoni o'zingiz chizmang va o'zgartirmang.
- Shrift: `files` ga TTF yo'li va vaznini qo'shing. Ko'p shriftlarda ў қ ғ ҳ yoki ʻ yo'q (masalan, Manrope'da). Quyidagi satrni render qilib tekshiring: `oʻ gʻ Oʻ Gʻ sh ch ’ ў қ ғ ҳ Ў Қ Ғ Ҳ — «» №`. Harf yetishmasa skript aytadi; bunda kirill matn uchun Onest'ni taklif qiling.

Sozlagach, bitta `ig-post` namunasini chiqarib, foydalanuvchiga tasdiqlating.
