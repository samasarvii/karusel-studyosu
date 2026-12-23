# Karusel stüdyosu

**Claude tarzını sorsun, yazı tipi ve renk önersin, karuselini o tarzda yapsın. Slaytlar resim olarak değil, sürükleyip düzenleyebildiğin bir stüdyoda açılsın.**

## Promptu kopyala

Claude Code'da boş bir klasör aç, bunu yapıştır. Kutunun sağ üstündeki düğme hepsini kopyalar.

```
https://github.com/samasarvii/karusel-studyosu reposundaki skill'i bu projeye yükle: karusel-studyosu klasörünü .claude/skills/ içine koy. Sonra içindeki SKILL.md dosyasını oku ve adımlarını uygula.

Önce bana tarzımı tek tek sor: 3 hazır stili göster, yazı tipi ve renk paleti öner, istersem kendi fontumu ve renklerimi yükleyeyim. Cevaplarımı karusel-stilim.md dosyasına yaz. Sonra içeriğimi iste ve ilk karuselimi yap.

Benimle Türkçe ve sade konuş.
```

Sonraki karusellerde "karusel yap" deyip içeriğini vermen yeterli. Tarzını tekrar sormaz.

## 3 hazır stil

Aynı içerik, üç farklı tarz. Birini seç ya da beğendiğin görselleri at, kendi stilin çıksın.

**Kadife:** koyu, dokulu, dergi gibi. Benim stilim.

<img src="assets/kadife.jpg" alt="Bordo kadife ve krem kâğıt üstünde dört slayt: Kahven neden acı?">

**Afiş:** düz renk, dev harf.

<img src="assets/afis.jpg" alt="Domates, pembe, limon ve koyu yeşil zeminde dört slayt, dev harfler ve fincan şekli">

**Fiş:** market fişi gibi, biraz şakacı.

<img src="assets/fis.jpg" alt="Mavi zeminde market fişine benzeyen dört slayt, barkod ve kırmızı damga">

## Yazı tipi ve renkler

Claude her stil için üç yazı tipi ve üç renk paleti önerir. Hepsini gerçek slaytların üstünde görüp seçersin.

<img src="assets/secim.jpg" alt="Seçim sayfası: Kadife stili için üç yazı tipi ve bordo, zümrüt, gece mavisi renk paletleri">

Kendi fontun varsa dosyasını sohbete sürükle ya da Google Fonts'taki adını yaz. Kendi renklerin varsa kodlarını, logonu ya da bir ekran görüntüsü at. Claude Türkçe harflere ve okunurluğa bakar, sana göstermeden devam etmez.

Her stilin kuralları tek bir dosyada: [kadife](karusel-studyosu/stiller/kadife/stil.md), [afiş](karusel-studyosu/stiller/afis/stil.md), [fiş](karusel-studyosu/stiller/fis/stil.md). Kendi stil dosyanı elle yazmak istersen birini kopyalayıp değiştir.

## Stüdyo nasıl çalışıyor?

1. Öğeyi **sürükle**, ortaya gelince çizgi çıkar.
2. Yazıya **çift tıkla**, değiştir.
3. Claude'un yapmasını istediğin şey için öğeye tıkla, alttaki kutuya **not** yaz: "bunu iki satır yap".
4. **Claude'a kopyala**'ya bas, sohbete yapıştır. Claude hepsini dosyaya işler.
5. "Tamam" deyince slaytları 1080x1350 PNG olarak alırsın.

## Takılırsan

- **Neden sohbet değil de Claude Code?** Stil dosyan ve karusellerin bilgisayarındaki klasörde kalıyor, bir dahaki sefere oradan okunuyor.
- **Düğmeler ya da fontlar gelmiyor:** stüdyoyu Claude'un önizlemesinde değil, Chrome ya da Edge'de aç. Fontlar için internet gerekiyor.
- **Claude soru sormadan tasarlamaya başladı:** "Önce SKILL.md'deki soruları sor" yaz.
- **Repoyu indiremedi:** yeşil **Code** düğmesinden zip'i indir, `karusel-studyosu` klasörünü projene koy, "bu skill'i yükle" de.

## Lisans

Kod MIT. Fontlar Google Fonts'tan geliyor, kendi lisansları var.

Instagram: [@tech.ai.stuff](https://www.instagram.com/tech.ai.stuff/)
