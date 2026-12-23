---
name: karusel-studyosu
description: Kişinin kendi tarzında Instagram karuseli yapar. İlk kullanımda tarzını, renklerini ve fontunu sorar, 3 hazır stilden birini de seçtirebilir, cevapları karusel-stilim.md dosyasına yazar. Sonra slaytları resim olarak değil, sürüklenip düzenlenebilen bir stüdyoda açar ve onaylanınca PNG verir. "karusel", "karusel yap", "carousel", "slayt hazırla", "stilimi değiştir", "bunu karusele çevir" dendiğinde ya da stüdyodan kopyalanan değişiklikler yapıştırıldığında kullan.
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
2. **Hangi stille başlayalım?** Sormadan önce `stiller/` içindeki üç örneği tarayıcıda aç ki görerek seçsin.
   - Kadife: koyu, dokulu, dergi gibi
   - Afiş: düz renk, dev harf
   - Fiş: market fişi gibi, şakacı
   - Kendi stilim: 3-5 beğendiği görseli ya da eski karusellerini ister, ortak yanlarını çıkarırsın
3. **Renklerin ve fontların belli mi?** Belliyse al. Hazır stil seçtiyse "aynen kalsın" da bir cevap.
4. **Asla görmek istemediğin ne var?**
5. **Son slaytta insanlar ne yapsın?** Kaydetsin, yorum yazsın, arkadaşına göndersin.

Kendi stilini isteyen birinin gönderdiği görselleri kopyalama. Renk, yazı karakteri, doku ve yerleşim fikrini al, parçaları yeniden yap. Başkasının logosunu, fotoğrafını ya da çizimini slayta koyma.

Cevapları projenin ana klasörüne `karusel-stilim.md` olarak yaz. Biçim: seçilen `stiller/<ad>/stil.md` ile aynı başlıklar (Tarz, Stil, Tipografi, Yasak), üstüne "Sayfa" ve "Son slayt" bölümleri. Hazır stilin **bütün** kurallarını ve değerlerini taşı, kişinin cevaplarıyla değiştir. Kişi stilin ana rengini istemiyorsa o rengi her yerden çıkar, yerine bir renk öner ve zemin sayısını koru. Fontun ş ğ ı İ ç ö ü harflerini desteklediğini kontrol et. Dosyayı kısa bir özetle göster, onay al.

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

Kendi stilini isteyenler için de en yakın örnekten başla, `<style>` bölümünü ve yerleşimi `karusel-stilim.md`'ye göre baştan yaz.

`index.html` kuralları:

- `<title>` karuselin adı olsun, stüdyo üstte onu gösteriyor.
- Her slayt `<section class="slayt">`, 1080x1350.
- Oynatılabilir her şey ayrı bir `class="el"` öğesi, slaytın doğrudan çocuğu, `data-el` adıyla ve satır içi `left`, `top`, `width` ile. Bir slaytta aynı `data-el` iki kez olmasın.
- Yer değiştirmesi istenmeyen süs `class="sabit"`.
- Yazı 30 px'ten küçük olmasın. Kenardan 60 px içeride kalsın. Her slaytta `n/toplam` sayacı olsun.
- Slaytlar arasında yerleşim değişsin; aynı kalıbı üst üste tekrarlama (Fiş stili hariç).

## 5. Kendin kontrol et, sonra aç

Her slaytın PNG'sini al (6. adımdaki komut) ve **bak**: taşan ya da kesilen yazı, üst üste binen öğe, okunmayan renk, bozuk Türkçe harf, tek kelime kalan satır. Kelime satır sonunda ortadan bölünmüşse ("bitiremiyors / un") o başlığın ve aynı türdeki diğer başlıkların puntosunu birlikte küçült. Boş kalan slayt, tek başına anlaşılmayan başlık, kenarda yarım kalmış şekil de hata sayılır. Düzelt, tekrar bak. Kontrol etmeden gösterme.

Sonra `index.html` dosyasını kişinin tarayıcısında aç (Windows: `start`, macOS: `open`, Linux: `xdg-open`) ve aşağıdakini söyle. Claude uygulamasının önizleme panelinde açma: fontlar ve düğmeler orada gelmiyor. Stil örneklerini açarken de aynısı geçerli.

> Stüdyo açıldı. Fare tekerleğiyle diğer slaytlara kay. Sürükleyerek taşı, yazıya çift tıklayıp değiştir. Benim yapmamı istediğin bir şey varsa öğeye tıkla, alttaki kutuya not yaz. Bitince "Claude'a kopyala"ya bas ve buraya yapıştır.

**Yapıştırılan değişiklikler:** "Slayt 2, baslik: yeri left:80px top:240px; NOT: ..." biçiminde gelir. Yer, boy ve yazı değişikliklerini aynen işle. NOT satırlarını sen yap ve o öğedeki `data-not` özelliğini sil. Yazıdaki ` / ` satır sonudur. Söylenmeyen hiçbir şeyi değiştirme. Kişi "Kaydet" ile dosyanın üstüne yazmış olabilir, o yüzden önce dosyayı yeniden oku. Sonra değişen slaytların PNG'sini al ve bak. Kişinin taşıdığı bir şey başka bir öğeye biniyorsa ya da istediği renk okunmuyorsa istediğini yap, bunu söyle ve tek bir düzeltme öner. Bitince sayfayı yenilemesini söyle.

**Düzeltmeden kural çıkar:** kişi bir şeyi stil olarak düzelttiyse ("sarı kullanma", "başlıklar daha küçük") bunu aynı anda `karusel-stilim.md` dosyasına da yaz. Tek bir öğe için bırakılan not kural değildir.

## 6. PNG al

Onay gelince her slayt için, yolları tam yazarak:

```
"<chrome>" --headless=new --user-data-dir="<geçici klasör>" --hide-scrollbars --allow-file-access-from-files --window-size=1080,1350 --virtual-time-budget=9000 --screenshot="<klasör>/slayt-1.png" "file:///<klasör>/index.html?s=1"
```

`?s=N` sadece N. slaytı gösterir. Chrome genelde şurada: Windows `C:/Program Files/Google/Chrome/Application/chrome.exe`, macOS `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`. Yoksa Edge aynı komutla çalışır. Yolda boşluk varsa `%20` yaz. Birkaç slaytı aynı anda alacaksan her birine ayrı geçici klasör ver, bitince o klasörleri sil. PNG'lerin 1080x1350 olduğunu kontrol et ve kişiye nerede durduklarını söyle.

## 7. Stil değişsin denirse

`karusel-stilim.md`'yi değiştirmeden önce eskisini `karusel-stilim-eski.md` olarak sakla. Eski karusellere dokunma.
