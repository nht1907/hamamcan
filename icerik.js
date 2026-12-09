/* =====================================================================
   HAMAMCAN'IN SAYI MACERASI — OYUN İÇERİĞİ
   ---------------------------------------------------------------------
   Bu dosya oyunun "veri" kısmıdır: bölgeler, bölümler, hikaye ve
   Hamamcan'ın replikleri. Oyunun kodu (index.html) değişmeden yeni bölge,
   yeni bölüm ya da yeni soru eklemek için yalnızca bu dosyayı düzenleyin.

   NASIL GÜNCELLENİR?
   1) Yeni bölge eklemek: "bolgeler" listesinin SONUNA yeni bir { ... }
      ekleyin. (Araya eklemeyin; kayıtlı yıldızlar sıraya göre tutulur.)
   2) Her bölgenin 3 bölümü vardır. Her bölüm "tipler" listesindeki soru
      tiplerinden rastgele 8 soru üretir. Kullanılabilir tipler aşağıda,
      SORU TİPLERİ başlığında listelenmiştir.
   3) Elle yazılmış soru eklemek için bölgeye "sabitSorular" ekleyin:
        { bolum: 1, konu: 'Konu adı', soru: 'Soru metni',
          dogru: '12', yanlislar: ['10', '14', '21'],
          aciklama: 'Yanlış yapınca gösterilecek açıklama' }
      bolum: 1, 2, 3 ya da 0 (hepsi). Bir bölümde "tipler" boşsa bölüm
      tamamen sabit sorulardan oluşur.
   4) {ad} yazan yerlere oyuncunun adı (ör. Demir) gelir.
   5) Değişiklikten sonra "surum"u artırın (ör. '2.1'). Uygulama internete
      bağlanınca yeni sürümü kendiliğinden alır.

   SORU TİPLERİ (tipler listesinde kullanılır)
   Sayılar  : bas (basamak değeri), buy (en büyük/küçük), yuv (yuvarlama),
              oku (okunuş), oru (örüntü)
   Toplama  : top (toplama), cik (çıkarma), eks (eksik sayı), tah (tahmin)
   Çarpma   : ctab (çarpım tablosu), ceks (eksik çarpan), c21 (2 bas. × 1 bas.),
              c10 (10/100 ile çarpma), c22 (2 bas. × 2 bas.), c31 (3 bas. × 1 bas.)
   Bölme    : btab (bölme tablosu), beks (eksik bölen), btam (bölme),
              b10 (10/100 ile bölme), bkal (kalanı bul), bbol (bölümü bul)
   Kesirler : kboya (kesri tanı), kbirim (birim kesir karşılaştır),
              kkac (bütünde kaç birim kesir), kcok1 (çokluğun birim kesri),
              kesit (paydası eşit karşılaştır), kbil (basit/bileşik),
              ktop (kesir toplama), kcik (kesir çıkarma),
              kcokn (çokluğun kesri), ktam (tam sayılı kesir)
   Ölçme    : kenar (kenar/köşe), aci (açı çeşidi), uzun (uzunluk),
              cevre (dikdörtgen çevresi), kare (kare çevresi), saat (saat okuma),
              kg (kütle), alan (alan), zaman (zaman birimleri), litre (sıvı ölçme),
              ters (çevreden kenar bulma)
   Problem  : p1 (toplama), p2 (çıkarma), p3 (çarpma), p4 (bölme),
              p5 (iki işlem: çarpma-çıkarma), p6 (para üstü), p7 (iki işlem: çarpma-toplama),
              p8 (kat problemi), p9 (iki işlem: çıkarma-toplama), p10 (kesir problemi),
              p11 (kalanlı bölme problemi)
   ===================================================================== */
window.HAMAMCAN_ICERIK = {
  surum: '2.0',
  tarih: '2026-12-09',

  bolgeler: [
    { ad: 'Sayılar Ormanı', konu: 'Basamak değeri, karşılaştırma, yuvarlama, okunuş', renk: '#3fb26b',
      giris: '“Bu ağaçların numaraları benim antenlerimden bile dolaşık!” Karmakarış Bulut ormandaki sayıları dağıtmış. Basamakları doğru bulursak ilk pusula parçası bizim!',
      bitis: '“Ağaçlar düzeldi! Ormandan çıkarken kimse bana böcek demedi, kahraman dedi!”',
      ikon: '<svg viewBox="0 0 56 56"><rect x="24" y="34" width="8" height="16" rx="2" fill="#7a4b22"/><circle cx="28" cy="24" r="17" fill="#c8f2d6"/><circle cx="21" cy="21" r="5" fill="#fff" opacity=".6"/></svg>',
      bolumler: [
        { tipler: ['bas', 'bas', 'buy', 'yuv', 'oku', 'oru'] },
        { tipler: ['bas', 'bas', 'buy', 'yuv', 'oku', 'oru'] },
        { tipler: ['bas', 'bas', 'buy', 'yuv', 'oku', 'oru'] }
      ] },

    { ad: 'Toplama Nehri', konu: 'Toplama, çıkarma, eksik sayı, tahmin', renk: '#2a9df4',
      giris: '“Ben hamamböceğiyim, suyu severim ama bu ceket ıslanmamalı!” Köprü taşlarını toplayıp çıkararak karşıya geçeceğiz. Eldeyi unutma!',
      bitis: '“Nehri geçtik ve ceketim kupkuru!”',
      ikon: '<svg viewBox="0 0 56 56"><path d="M4 20 q8-8 16 0 t16 0 t16 0M4 32 q8-8 16 0 t16 0 t16 0M4 44 q8-8 16 0 t16 0 t16 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>',
      bolumler: [
        { tipler: ['top', 'cik', 'top', 'cik'] },
        { tipler: ['top', 'cik', 'tah', 'eks'] },
        { tipler: ['top', 'cik', 'eks', 'tah'] }
      ] },

    { ad: 'Çarpım Dağı', konu: 'Çarpım tablosu, iki basamaklı çarpma', renk: '#8d6be8',
      giris: '“Altı bacağım var ama bu dağa çarpım tablosu olmadan tırmanamam!” Çarpma basamaklarıyla zirveye çıkalım.',
      bitis: '“Zirvedeyiz! Buradan bütün ada görünüyor.”',
      ikon: '<svg viewBox="0 0 56 56"><path d="M4 50 L22 14 L34 34 L40 24 L54 50Z" fill="#e3dafc"/><path d="M17 24 L22 14 L27 24 L22 21Z" fill="#fff"/></svg>',
      bolumler: [
        { tipler: ['ctab', 'ctab', 'ctab', 'ceks'] },
        { tipler: ['c21', 'c21', 'c10', 'ceks', 'ctab'] },
        { tipler: ['c22', 'c31', 'c21', 'c22'] }
      ] },

    { ad: 'Bölme Mağarası', konu: 'Bölme, kalanlı bölme, 10 ve 100 ile bölme', renk: '#5b6b8c',
      giris: '“Karanlık mağaralar benim evim sayılır, ama bu kapı sadece bölmeyle açılıyor.” Hazineyi eşit paylaştıralım!',
      bitis: '“Mağaradan çıktık, hazine de adil paylaşıldı!”',
      ikon: '<svg viewBox="0 0 56 56"><path d="M6 50 V30 a22 22 0 0 1 44 0 V50Z" fill="#cfd6e3"/><path d="M18 50 V34 a10 10 0 0 1 20 0 V50Z" fill="#2b3447"/><circle cx="28" cy="42" r="3" fill="#ffc83d"/></svg>',
      bolumler: [
        { tipler: ['btab', 'btab', 'btab', 'beks'] },
        { tipler: ['btam', 'btam', 'b10', 'btab'] },
        { tipler: ['bkal', 'bkal', 'bbol', 'b10', 'btam'] }
      ] },

    { ad: 'Kesir Pastanesi', konu: 'Kesirler, karşılaştırma, bir çokluğun kesri', renk: '#ff6f9c',
      giris: '“Pasta kokusu! Merak etme, sadece bir kırıntı alacağım... belki 1/8\'ini.” Kesirleri bilirsek kimse küsmez.',
      bitis: '“Pastanın son dilimini sana ayırdım. Kırıntısı benim!”',
      ikon: '<svg viewBox="0 0 56 56"><path d="M8 44 L48 44 L48 30 L8 22Z" fill="#fff4d6"/><path d="M8 22 L48 30 L48 34 L8 26Z" fill="#fff"/><circle cx="40" cy="22" r="5" fill="#e8474b"/></svg>',
      bolumler: [
        { tipler: ['kboya', 'kboya', 'kbirim', 'kkac'] },
        { tipler: ['kcok1', 'kesit', 'kbil', 'kboya'] },
        { tipler: ['ktop', 'kcik', 'kcokn', 'ktam', 'kcokn'] }
      ] },

    { ad: 'Şekiller Şatosu', konu: 'Şekiller, açılar, çevre, alan, saat, ölçme', renk: '#f4a62a',
      giris: '“Bu şatoya terlikle girmek yasak, ben de çok rahatladım!” Kapıları açmak için açıları, çevreyi ve saati çözmeliyiz.',
      bitis: '“Şatonun kapıları ardına kadar açıldı!”',
      ikon: '<svg viewBox="0 0 56 56"><rect x="6" y="28" width="18" height="18" fill="#fff4d6"/><path d="M30 46 L42 22 L54 46Z" fill="#fff"/><circle cx="20" cy="15" r="9" fill="#fff"/></svg>',
      bolumler: [
        { tipler: ['kenar', 'aci', 'aci', 'uzun'] },
        { tipler: ['cevre', 'kare', 'saat', 'kg', 'saat'] },
        { tipler: ['alan', 'alan', 'zaman', 'litre', 'ters', 'saat'] }
      ] },

    { ad: 'Problem Kalesi', konu: 'Bir ve iki işlemli problemler', renk: '#e85d4a',
      giris: '“Ceketimi düzelttim, antenlerimi taradım. Hazırım!” Karmakarış Bulut kalenin tepesinde. Problemleri çözersek pusula tamamlanacak!',
      bitis: '“Kale bizim! Karmakarış Bulut kaçıyor!”',
      ikon: '<svg viewBox="0 0 56 56"><rect x="16" y="18" width="24" height="34" fill="#fff4d6"/><path d="M14 18 h28 v-6 h-5 v4 h-4 v-4 h-6 v4 h-4 v-4 h-5Z" fill="#fff4d6"/><rect x="24" y="38" width="8" height="14" rx="4" fill="#7a3d2c"/><path d="M28 12 V2 L40 6 L28 9" fill="#ffc83d" stroke="#fff" stroke-width="1"/></svg>',
      bolumler: [
        { tipler: ['p1', 'p2', 'p3', 'p4', 'p1', 'p2'] },
        { tipler: ['p5', 'p6', 'p7', 'p8', 'p9', 'p3', 'p4'] },
        { tipler: ['p5', 'p6', 'p7', 'p8', 'p9', 'p10', 'p11'] }
      ] }

    // ÖRNEK: Yeni bölge eklemek için aşağıdaki satırın başındaki "/*" ile
    // örneğin sonundaki "*/" işaretlerini silin. (Baştaki virgül gereklidir.)
    /*
    ,{ ad: 'Veri Limanı', konu: 'Tablo ve grafik okuma', renk: '#14a3a3',
      giris: '“Limandaki kasaları saymam lazım ama antenlerim yoruldu!”',
      bitis: '“Kasalar sayıldı, gemi yola çıkabilir!”',
      ikon: '<svg viewBox="0 0 56 56"><rect x="8" y="30" width="10" height="18" fill="#fff"/><rect x="23" y="20" width="10" height="28" fill="#fff"/><rect x="38" y="10" width="10" height="38" fill="#fff"/></svg>',
      bolumler: [ { tipler: [] }, { tipler: [] }, { tipler: [] } ],
      sabitSorular: [
        { bolum: 0, konu: 'Tablo okuma', soru: 'Bir sınıfta 12 kız, 15 erkek öğrenci var. Toplam kaç öğrenci var?',
          dogru: '27', yanlislar: ['25', '3', '28'], aciklama: '12 + 15 = 27' }
      ] }
    */
  ],

  hikaye: {
    giris: [
      ['Köpüklü bir sabah', 'Hamamcan, Büyük Hamam\'ın en şık hamamböceği. Pembe ceketini giymiş, köpüklerin arasında geziniyordu ki dev bir sabun köpüğü onu havaya kaldırdı!<br><b>Hamamcan:</b> “Ceketim ıslanmasın da, gerisi önemli değil!”', 'wow'],
      ['Pusula kırıldı!', 'Köpük patlayınca Hamamcan Sayı Adası\'na düştü. Eve dönüş yolunu gösteren Sayı Pusulası 7 parçaya ayrılmış. Bunu yapan, sayıları karıştırmayı seven Karmakarış Bulut!<br><b>Hamamcan:</b> “Bu kadar karışıklık benim bile antenlerimi dolaştırır!”', 'sad'],
      ['{ad}, yardım et!', '<b>Hamamcan:</b> “Hamamböcekleri her şeye dayanır derler. Ama matematikte sana ihtiyacım var!” Her bölgede soruları çözersek bir pusula parçası kazanırız. Her bölümde 3 canımız var. Yanlış yaparsak üzülme, birlikte öğreniriz!', 'happy']
    ],
    bitis: [
      ['Pusula tamamlandı!', 'Yedi parça birleşti ve Sayı Pusulası parıl parıl parladı. Karmakarış Bulut utandı ve sayıları bir daha karıştırmayacağına söz verdi.<br><b>Hamamcan:</b> “Gördün mü Bulut? Biz karışıklığa da dayanırız!”', 'wow'],
      ['Teşekkürler {ad}!', 'Hamamcan köpüklü yolunu buldu ve Büyük Hamam\'a geri döndü.<br><b>Hamamcan:</b> “{ad}, sen gerçek bir Matematik Kahramanısın! Ceketimi bile sana ödünç veririm... belki.” İstediğin bölümü tekrar oynayıp 3 yıldız toplamayı deneyebilirsin.', 'happy']
    ]
  },

  replikler: {
    soruArasi: ['“Antenlerim bu sorunun kolay olduğunu söylüyor.”', '“Sakin ol, ben hamamböceğiyim, her şeye dayanırım!”', '“Bu ceketi boşuna giymedim, ciddi bir soru geliyor.”', '“Hadi {ad}, beraber çözelim!”', '“Terlik görmekten daha korkutucu değil bu soru.”', '“Dikkatlice oku, aceleye gerek yok.”', '“Bu soruyu çözersek Karmakarış Bulut kıskançlıktan yağmur yağdırır!”', '“Hamamda en çok sevdiğim şey köpük, ikincisi matematik!”'],
    yanlis: ['“Hıh, olur böyle şeyler. Bak şöyle:”', '“Terlik değil, sadece küçük bir hata!”', '“Antenlerim de bazen yanlış sinyal alıyor. Şöyle düşünelim:”', '“Pes etmek yok! İşte çözüm:”'],
    dogru: ['Harika!', 'Bravo {ad}!', '“Antenlerim titredi, harika!”', '“Bunu terlik bile durduramaz!”', '“Ceketimin pembesi kadar güzel cevap!”', '“Hamamcan onaylıyor!”', '“İşte bu! Köpükler parlıyor!”', 'Doğru cevap!']
  },

  /* Haritada açılan kostümler: [anahtar, ad, gereken yıldız] */
  aksesuarlar: [['', 'Sade', 0], ['gozluk', 'Güneş gözlüğü', 8], ['pelerin', 'Kahraman pelerini', 20], ['tac', 'Altın taç', 40]]
};
