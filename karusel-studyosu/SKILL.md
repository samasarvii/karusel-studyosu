---
name: karusel-studyosu
description: Kişinin kendi tarzında Instagram karuseli yapar. İlk kullanımda tarzını sorar, yazı tipi ve renk paleti önerir, kişinin kendi fontunu ve renklerini de kabul eder, cevapları karusel-stilim.md dosyasına yazar. Sonra slaytları resim olarak değil, sürüklenip düzenlenebilen bir stüdyoda açar ve onaylanınca PNG verir. "karusel", "karusel yap", "carousel", "slayt hazırla", "stilimi değiştir", "fontumu değiştir", "renkleri değiştir", "bunu karusele çevir" dendiğinde ya da stüdyodan kopyalanan değişiklikler yapıştırıldığında kullan.
---

# Karusel stüdyosu

Kişiyle Türkçe ve sade konuş. Kod bilmediğini varsay: dosya adı ve komut anlatma, ne olduğunu ve sırada ne yapacağını söyle.

## 1. Stil dosyası var mı?

Projede `karusel-stilim.md` ara.

- **Var:** oku, 3. adıma geç. Tekrar soru sorma.
- **Yok:** 2. adımla başla. Skill'i kurarken projeye indirdiğin geçici repo klasörü kaldıysa önce onu sil. Stil belli olmadan slayt tasarlama.

## 2. Soruları sor

Tek tek sor, cevabı bekle, sonra sıradakine geç. Seçenek gösterebilen bir soru aracın varsa onu kullan. "Sen seç" derse seç ve ne seçtiğini tek cümleyle söyle. Kişi bir cevabı zaten verdiyse o soruyu atla. Cevap yarım kaldıysa ("Afiş olsun ama") önce onu tamamlat.

1. **Sayfan ne anlatıyor, kime konuşuyorsun?** Hesap adını da al.
2. **Hangi stille başlayalım?** Sormadan önce `stiller/secim.html` sayfasını tarayıcıda aç ki görerek seçsin. Üç stil, yazı tipleri ve renkler orada gerçek slaytların üstünde duruyor.
   - Kadife: koyu, dokulu, dergi gibi
   - Afiş: düz renk, dev harf
   - Fiş: market fişi gibi, şakacı
   - Kendi stilim: 3-5 beğendiği görseli ya da eski karusellerini ister, ortak yanlarını çıkarırsın
3. **Yazı tipin böyle mi olsun?** Boş bırakıp "hangi fontu istersin" deme, sen öner. Seçilen stilin `stiller/oneriler.js` içindeki üç yazı tipini adı ve hissiyle say, sayfasına en uygun olanı başa koy ve nedenini tek cümleyle söyle. Son seçenek hep "Kendi fontumu yükleyeceğim".
4. **Renklerin böyle mi olsun?** Aynı şekilde üç paleti öner, en uygununu başa koy, nedenini söyle. Son seçenek hep "Kendi renklerim var".
5. **Asla görmek istemediğin ne var?**
6. **Son slaytta insanlar ne yapsın?** Kaydetsin, yorum yazsın, arkadaşına göndersin.

Kişi sayfadaki "Seçimi kopyala" ile "Stil Afiş, yazı tipi B (...), renk 2 (...)" yapıştırırsa 2, 3 ve 4. sorular cevaplanmış demektir, tekrar sorma. "Yazı tipi A olsun ama daha kalın", "2 ama yeşili açık" gibi karışık cevapları da kabul et.

**Kendi fontunu yüklerse:** Google Fonts'taki adını yazması ya da dosyayı (.ttf, .otf, .woff2) sohbete sürüklemesi, olmazsa proje klasörüne koyması yeter. Kullanma hakkı olan bir font olmasını bir kere hatırlat. Sonra:
- Fontu yedek yazı tipi çok farklı görünecek şekilde (`"Fontun Adı",cursive`) yazıp "ş ğ ı i İ ç ö ü Ş Ğ Ç Ö Ü" satırının ve "Bitkin için ışığı değiştir" cümlesinin resmini al ve bak. Bazı fontlar i ile ı'yı aynı çizer, ona da dikkat et. Eksik ya da başka görünen harf varsa hangileri olduğunu söyle, önerilerden en yakınını teklif et.
- Tek dosya verdiyse başlıkta kullan, metin için uyumlu bir font öner. Kalınlık değerini fontun gerçek kalınlığına eşitle. İtaliği yoksa `<style>`'a `*{font-synthesis:none}` ekle, vurgu sadece renkle kalsın.

**Kendi renklerini verirse:** kod, logo, ekran görüntüsü ya da "pastel, yeşilli" gibi bir tarif olabilir. Paletin bütün adlarını bunlardan doldur, eksik rengi sen tamamla ve ne eklediğini söyle. Yazı zeminde okunmuyorsa tonu biraz koyulaştır ya da aç ve bunu da söyle.

Kişinin fontunu ya da paletini `stiller/oneriler.js` içindeki ilgili listeye `id: 'Sen'` ile ekle. Font dosyasını `stiller/` içine kopyala ki sayfa bulsun. Sonra resmini alıp bak, sayfayı yeniletip göster: "Böyle mi olsun?" Onaylamadan geçme. Fontu olmadıysa ve önerilerden birine geçtiyse listeye ekleme, o önerinin harfini seçili yap.

**Sayfa hep son kararı göstersin:** her cevaptan sonra `oneriler.js`'in başındaki `SECILI` satırını güncelle (`{ stil: 'afis', yazi: 'C', renk: 'Sen' }` gibi). Güncellemezsen sayfa yenilenince Kadife'ye döner ve kişi kendi seçimini göremez.

**Kendi stilini isterse** gönderdiği görsellere bakıp ona özel üç yazı tipi ve üç palet hazırla, `oneriler.js`'e `kendi` adında stil olarak ekle (`taban` en yakın hazır stil), `SECILI`'de stili `'kendi'` yap, sayfayı aç ve 3. ile 4. soruyu bunlarla sor. Yazı tiplerini Google Fonts'tan ve Türkçe harfleri olanlardan seç. Görselleri kopyalama: renk, yazı karakteri, doku ve yerleşim fikrini al, parçaları yeniden yap. Başkasının logosunu, fotoğrafını ya da çizimini slayta koyma.

Cevapları projenin ana klasörüne `karusel-stilim.md` olarak yaz. Biçim: seçilen `stiller/<ad>/stil.md` ile aynı başlıklar (Tarz, Stil, Tipografi, Yasak), üstüne "Sayfa" ve "Son slayt" bölümleri. Hazır stilin **bütün** kurallarını taşı. Stil bölümüne seçilen paletin `degisken` değerlerini, Tipografi bölümüne seçilen yazı tipinin `link` (ya da `dosya`) ve `degisken` değerlerini `oneriler.js`'ten olduğu gibi yaz, stil dosyasındaki eski değerler kalmasın. Kişi stilin ana rengini istemiyorsa o rengi her yerden çıkar, yerine bir renk öner ve zemin sayısını koru. Dosyayı kısa bir özetle göster, onay al.

## 3. İçerik

İçeriği iste ya da verdiği konudan çıkar. Tasarlamadan önce slayt slayt yazıyı göster:

- İlk slayt kapak: en fazla 6 kelimelik tek başlık. Stilin örneğinde kapakta kısa bir liste ya da alt satır varsa o kalabilir. Son slayt çağrı. Aradakilerde **tek fikir**.
- Toplam 4-10 slayt. Az içeriği uzatma.
- Rakam, alıntı, sonuç ve ekran görüntüsü uydurma. Bilmediğin yere `[rakam?]` koy ve sor.
- Klişe başlık yok: "Potansiyelini keşfet", "Bunu bilmiyorsan geride kalırsın" gibi.

Kişi "hemen yap" dediyse yazıyı göstermeden devam et.

## 4. Stüdyoyu kur

`karuseller/<tarih>-<kısa-ad>/` klasörünü aç ve içine koy:

- `studyo/studyo.css` ve `studyo/studyo.js` (değiştirmeden)
- Seçilen stilin `ornek.html` dosyası, `index.html` adıyla. Yolları düzelt: `../../studyo/studyo.css` → `studyo.css`, `../../studyo/studyo.js` → `studyo.js`
- Stilin görselleri (`kadife.jpg` gibi)
- Kişinin kendi font dosyası varsa `stiller/`'deki dosyanın bir kopyası, `<style>` içinde `@font-face` ile

Seçilen yazı tipi ve renkler `index.html`'e işlensin: `:root` satırlarına `karusel-stilim.md`'deki değerleri, `<head>`'deki Google Fonts bağlantısının yerine seçilen fontun bağlantısını yaz.

Kendi stilini isteyenler için de en yakın örnekten başla, `<style>` bölümünü ve yerleşimi `karusel-stilim.md`'ye göre baştan yaz.

`index.html` kuralları:

- `<title>` karuselin adı olsun, stüdyo üstte onu gösteriyor.
- Her slayt `<section class="slayt">`, 1080x1350.
- Oynatılabilir her şey ayrı bir `class="el"` öğesi, slaytın doğrudan çocuğu, `data-el` adıyla ve satır içi `left`, `top`, `width` ile. Bir slaytta aynı `data-el` iki kez olmasın.
- Yer değiştirmesi istenmeyen süs `class="sabit"`.
- Yazı 30 px'ten küçük olmasın. Yazılar kenardan en az 56 px içeride kalsın. Her slaytta `n/toplam` sayacı olsun.
- Slaytlar arasında yerleşim değişsin; aynı kalıbı üst üste tekrarlama (Fiş stili hariç).

## 5. Kendin kontrol et, sonra aç

Her slaytın PNG'sini al (6. adımdaki komut) ve **bak**: taşan ya da kesilen yazı, üst üste binen öğe, okunmayan renk, bozuk Türkçe harf, tek kelime kalan satır. Kelime satır sonunda ortadan bölünmüşse ("bitiremiyors / un") kapak ve son slayt dahil bütün büyük başlıkların puntosunu birlikte küçült, kapak hiçbir zaman içerideki başlıklardan küçük kalmasın. Ş ve ç'nin kuyruğu alt satıra değiyorsa satır aralığını aç. Boş kalan slayt, tek başına anlaşılmayan başlık, kenarda yanlışlıkla yarım kalmış gibi duran şekil de hata sayılır (Afiş'te şekil bilerek ve belirgin biçimde taşabilir, ama sayacı ve yazıyı kapatmaz). Düzelt, tekrar bak. Kontrol etmeden gösterme.

Sonra `index.html` dosyasını kişinin tarayıcısında aç (Windows: `start`, macOS: `open`, Linux: `xdg-open`) ve aşağıdakini söyle. Claude uygulamasının önizleme panelinde açma: fontlar ve düğmeler orada gelmiyor. Seçim sayfasını açarken de aynısı geçerli.

> Stüdyo açıldı. Fare tekerleğiyle diğer slaytlara kay. Sürükleyerek taşı, yazıya çift tıklayıp değiştir. Benim yapmamı istediğin bir şey varsa öğeye tıkla, alttaki kutuya not yaz. Bitince "Claude'a kopyala"ya bas ve buraya yapıştır.

**Yapıştırılan değişiklikler:** "Slayt 2, baslik: yeri left:80px top:240px; NOT: ..." biçiminde gelir. Yer, boy ve yazı değişikliklerini aynen işle. NOT satırlarını sen yap ve o öğedeki `data-not` özelliğini sil. Yazıdaki ` / ` satır sonudur. Söylenmeyen hiçbir şeyi değiştirme. Kişi "Kaydet" ile dosyanın üstüne yazmış olabilir, o yüzden önce dosyayı yeniden oku. Sonra değişen slaytların PNG'sini al ve bak. Kişinin taşıdığı bir şey başka bir öğeye biniyorsa ya da istediği renk okunmuyorsa istediğini yap, bunu söyle ve tek bir düzeltme öner. Bitince sayfayı yenilemesini söyle.

**Düzeltmeden kural çıkar:** kişi bir şeyi stil olarak düzelttiyse ("sarı kullanma", "başlıklar daha küçük") bunu aynı anda `karusel-stilim.md` dosyasına da yaz. Tek bir öğe için bırakılan not kural değildir.

## 6. PNG al

Onay gelince (kişi "hemen yap" dediyse onay beklemeden) her slayt için, yolları tam yazarak:

```
"<chrome>" --headless=new --user-data-dir="<geçici klasör>" --hide-scrollbars --allow-file-access-from-files --window-size=1080,1350 --virtual-time-budget=9000 --screenshot="<klasör>/slayt-1.png" "file:///<klasör>/index.html?s=1"
```

`?s=N` sadece N. slaytı gösterir. Chrome genelde şurada: Windows `C:/Program Files/Google/Chrome/Application/chrome.exe`, macOS `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`. Yoksa Edge aynı komutla çalışır. Yolda boşluk varsa `%20` yaz. Birkaç slaytı aynı anda alacaksan her birine ayrı geçici klasör ver, bitince o klasörleri sil. PNG'lerin 1080x1350 olduğunu kontrol et ve kişiye nerede durduklarını söyle.

## 7. Stil değişsin denirse

`karusel-stilim.md`'yi değiştirmeden önce eskisini `karusel-stilim-eski.md` olarak sakla. Eski karusellere dokunma. Sadece yazı tipi ya da renk değişecekse seçim sayfasını aç, 3. ya da 4. soruyu sor, gerisini aynen bırak.
