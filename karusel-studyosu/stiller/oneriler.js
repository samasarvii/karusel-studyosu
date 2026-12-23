// Yazı tipi ve renk önerileri. Seçim sayfası (secim.html) buradan okur.
// "degisken" içindekiler ornek.html'in :root satırlarıyla aynı adları taşır: seçilen neyse oraya yazılır.
// Kişinin kendi fontu ya da rengi ilgili listeye id: 'Sen' ile eklenir. Font bir dosyaysa link yerine:
//   dosya: { 'Aile Adı': '../fontum.woff2' }   (dosya stiller/ klasöründe durur)
// Kişi hazır stil istemezse window.ONERILER'e "kendi" adında yeni bir stil eklenir, taban en yakın hazır stildir.
window.SECILI = { stil: 'kadife', yazi: 'A', renk: '1' }; // sayfa bunlar seçili açılır, her cevaptan sonra güncellenir
const G = 'https://fonts.googleapis.com/css2?family=';
window.ONERILER = {
  kadife: {
    ad: 'Kadife', his: 'koyu, dokulu, dergi gibi', taban: 'kadife',
    yazi: [
      { id: 'A', ad: 'Bodoni Moda + Archivo', his: 'dergi kapağı gibi, iddialı', link: G + 'Archivo:wght@500;800&family=Bodoni+Moda:ital,opsz,wght@0,6..96,800;1,6..96,800&display=swap',
        degisken: { '--baslik-font': '"Bodoni Moda",serif', '--baslik-kalin': '800', '--baslik-ayar': "'opsz' 11", '--baslik-aralik': '-.02em', '--metin-font': 'Archivo,sans-serif', '--kapak-boy': '170px', '--ic-boy': '128px', '--deger-boy': '300px' } },
      { id: 'B', ad: 'Fraunces + Figtree', his: 'yumuşak, sıcak, samimi', link: G + 'Figtree:wght@500;800&family=Fraunces:ital,opsz,wght@0,9..144,700;1,9..144,700&display=swap',
        degisken: { '--baslik-font': 'Fraunces,serif', '--baslik-kalin': '700', '--baslik-ayar': "'opsz' 72", '--baslik-aralik': '-.03em', '--metin-font': 'Figtree,sans-serif', '--kapak-boy': '166px', '--ic-boy': '126px', '--deger-boy': '290px' } },
      { id: 'C', ad: 'Familjen Grotesk', his: 'düz, modern, sakin', link: G + 'Familjen+Grotesk:ital,wght@0,500..700;1,500..700&display=swap',
        degisken: { '--baslik-font': '"Familjen Grotesk",sans-serif', '--baslik-kalin': '700', '--baslik-ayar': 'normal', '--baslik-aralik': '-.045em', '--metin-font': '"Familjen Grotesk",sans-serif', '--kapak-boy': '182px', '--ic-boy': '136px', '--deger-boy': '310px' } },
    ],
    renk: [
      { id: '1', ad: 'Bordo ve altın', his: 'sıcak, gösterişli',
        degisken: { '--kadife-ton': '#640017', '--kadife-karisim': 'normal', '--kagit-ton': '#ECE5C9', '--kagit-karisim': 'normal', '--sus': 'none', '--kadife-yazi': '#EFEFC9', '--kadife-vurgu': '#F6D98E', '--kagit-baslik': '#640017', '--kagit-vurgu': '#5A5E27', '--kagit-yazi': '#2F1B1A' } },
      { id: '2', ad: 'Zümrüt ve bakır', his: 'doğal, sakin, zengin',
        degisken: { '--kadife-ton': '#0B5B43', '--kadife-karisim': 'luminosity', '--kagit-ton': '#ECE5C9', '--kagit-karisim': 'normal', '--sus': 'hue-rotate(150deg) saturate(.6)', '--kadife-yazi': '#F1EBD3', '--kadife-vurgu': '#F0B183', '--kagit-baslik': '#0E4836', '--kagit-vurgu': '#8A3F17', '--kagit-yazi': '#1D2A24' } },
      { id: '3', ad: 'Gece mavisi ve şeftali', his: 'serin, derin, sade',
        degisken: { '--kadife-ton': '#1C3F94', '--kadife-karisim': 'luminosity', '--kagit-ton': '#D3DAE4', '--kagit-karisim': 'luminosity', '--sus': 'hue-rotate(230deg) saturate(.7)', '--kadife-yazi': '#EEF0F2', '--kadife-vurgu': '#FFC2A3', '--kagit-baslik': '#1A2F6B', '--kagit-vurgu': '#97361F', '--kagit-yazi': '#1B2233' } },
    ],
  },
  afis: {
    ad: 'Afiş', his: 'düz renk, dev harf', taban: 'afis',
    yazi: [
      { id: 'A', ad: 'Bricolage Grotesque', his: 'dar, dev, enerjik', link: G + 'Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,600..800&display=swap',
        degisken: { '--baslik-font': '"Bricolage Grotesque",sans-serif', '--baslik-kalin': '800', '--baslik-en': '75%', '--dev-boy': '262px', '--dev-satir': '.84', '--metin-font': '"Bricolage Grotesque",sans-serif' } },
      { id: 'B', ad: 'Alfa Slab One + Archivo', his: 'eski afiş gibi, tok', link: G + 'Alfa+Slab+One&family=Archivo:wght@600;800&display=swap',
        degisken: { '--baslik-font': '"Alfa Slab One",serif', '--baslik-kalin': '400', '--baslik-en': '100%', '--dev-boy': '200px', '--dev-satir': '1.13', '--metin-font': 'Archivo,sans-serif' } },
      { id: 'C', ad: 'Dela Gothic One + Figtree', his: 'geniş, yuvarlak, oyuncu', link: G + 'Dela+Gothic+One&family=Figtree:wght@600;800&display=swap',
        degisken: { '--baslik-font': '"Dela Gothic One",sans-serif', '--baslik-kalin': '400', '--baslik-en': '100%', '--dev-boy': '196px', '--dev-satir': '1.15', '--metin-font': 'Figtree,sans-serif' } },
    ],
    renk: [
      { id: '1', ad: 'Domates, pembe, limon', his: 'canlı, yazlık', degisken: { '--ana': '#FF4A26', '--acik': '#FFC2DD', '--koyu': '#0C3B2E', '--parlak': '#E9F56B' } },
      { id: '2', ad: 'Gök, şeftali, sarı', his: 'neşeli, temiz', degisken: { '--ana': '#6FA0FF', '--acik': '#FFD8C2', '--koyu': '#121C52', '--parlak': '#FFD447' } },
      { id: '3', ad: 'Turuncu, krem, fıstık', his: 'toprak tonu, sıcak', degisken: { '--ana': '#EB8A3A', '--acik': '#F6E6C8', '--koyu': '#3D1C14', '--parlak': '#BBD182' } },
    ],
  },
  fis: {
    ad: 'Fiş', his: 'market fişi gibi, şakacı', taban: 'fis',
    yazi: [
      { id: 'A', ad: 'Martian Mono', his: 'kalın, net, modern', link: G + 'Martian+Mono:wght@400;700;800&display=swap',
        degisken: { '--font': '"Martian Mono",monospace', '--kalin': '800', '--aralik': '-.06em', '--baslik-boy': '92px', '--baslik-satir': '1.08', '--satir-boy': '33px', '--toplam-boy': '40px', '--damga-boy': '46px' } },
      { id: 'B', ad: 'VT323', his: 'eski yazarkasa ekranı gibi', link: G + 'VT323&display=swap',
        degisken: { '--font': 'VT323,monospace', '--kalin': '400', '--aralik': '0em', '--baslik-boy': '128px', '--baslik-satir': '.92', '--satir-boy': '44px', '--toplam-boy': '58px', '--damga-boy': '56px' } },
      { id: 'C', ad: 'Courier Prime', his: 'daktilo gibi, sakin', link: G + 'Courier+Prime:wght@400;700&display=swap',
        degisken: { '--font': '"Courier Prime",monospace', '--kalin': '700', '--aralik': '-.04em', '--baslik-boy': '112px', '--baslik-satir': '1.08', '--satir-boy': '39px', '--toplam-boy': '46px', '--damga-boy': '48px' } },
    ],
    renk: [
      { id: '1', ad: 'Buz mavisi, kırmızı damga', his: 'serin, temiz', degisken: { '--zemin': '#9DB4C0', '--kagit': '#FBFCFA', '--murekkep': '#22262B', '--damga': '#D4372C' } },
      { id: '2', ad: 'Fıstık, mor damga', his: 'taze, sakin', degisken: { '--zemin': '#A5C08F', '--kagit': '#FBFCF6', '--murekkep': '#1F2A20', '--damga': '#6A35B0' } },
      { id: '3', ad: 'Hardal, mavi damga', his: 'sıcak, dikkat çekici', degisken: { '--zemin': '#EDBB45', '--kagit': '#FFFDF5', '--murekkep': '#2A2118', '--damga': '#1F4FBF' } },
    ],
  },
};
