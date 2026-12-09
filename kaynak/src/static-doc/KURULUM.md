# Hamamcan'ın Sayı Macerası: kurulum ve kullanım

## Klasörde ne var?

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Oyunun kendisi ve Ebeveyn Paneli |
| `icerik.js` | Bölgeler, bölümler, hikaye, Hamamcan'ın sözleri. **Güncellemeler buradan yapılır.** |
| `bulut-ayar.js` | Bulut (Supabase) adresi ve anahtarı. Boşsa kayıtlar yalnızca cihazda kalır. |
| `manifest.webmanifest`, `sw.js`, `ikon-*.png` | Uygulama gibi kurulması ve internetsiz çalışması için |
| `supabase-kurulum.sql` | Bulut veritabanını hazırlayan kod (bir kez çalıştırılır) |

## 1. Oyunu internete koymak (bir kez)

Uygulama olarak kurulabilmesi için oyunun bir **https** adresinde durması gerekir. Ücretsiz yol GitHub Pages:

1. GitHub'da yeni bir depo aç (ör. `hamamcan`), bu klasördeki dosyaları yükle.
2. Depoda **Settings > Pages** bölümüne gir. "Branch" olarak `main` ve `/ (root)` seç, kaydet.
3. Birkaç dakika sonra adres hazır olur: `https://KULLANICIADI.github.io/hamamcan/`

(Claude'a GitHub erişimi verirsen bu adımları o yapar.)

## 2. Demir'in tablet ya da telefonuna kurmak

- **Android (Chrome):** Adresi aç. Ana sayfada **"Uygulamayı yükle"** düğmesi çıkar, ona dokun. Çıkmazsa Chrome menüsü (⋮) > **Ana ekrana ekle**.
- **iPad / iPhone (Safari):** Adresi **Safari** ile aç. Alttaki **Paylaş** düğmesi > **Ana Ekrana Ekle** > Ekle.

Sonra oyunu her zaman ana ekrandaki Hamamcan simgesinden aç. İlk açılıştan sonra internetsiz de çalışır.

> iPhone/iPad notu: Safari'de oynanan ile ana ekrandaki uygulamanın kayıtları ayrı tutulur. Bu yüzden Demir hep ana ekrandaki simgeden oynasın.

## 3. Bulut eşitleme (kayıtları kendi telefonundan görmek)

1. supabase.com'da ücretsiz proje aç (GitHub ile giriş yapılabilir).
2. **SQL Editor > New query**: `supabase-kurulum.sql` içeriğini yapıştır, **Run**'a bas.
3. **Connect** düğmesindeki **Project URL** ve **Publishable key** değerlerini `bulut-ayar.js` içine yaz (ya da Claude'a gönder, o yazar).
4. **Demir'in cihazında:** Ana sayfa > **Ebeveyn paneli** > PIN belirle > **"Bu cihaz Demir'in: eşitlemeyi aç"**. Bir aile kodu çıkar (ör. `K7QM-...`).
5. **"İzleme bağlantısını paylaş"** ile bağlantıyı kendine (WhatsApp vb.) gönder.
6. **Kendi telefonunda** o bağlantıyı aç, kendi PIN'ini belirle. Panel Demir'in kayıtlarını gösterir. "Yenile" ile en son hali gelir.

- Oyun internetsiz oynanınca kayıtlar cihazda bekler, internet gelince kendiliğinden gönderilir.
- Buluta ad ya da kişisel bilgi gitmez. Yalnızca konu, doğru/yanlış, süre, tarih ve yanlış yapılan soruların metni gider.
- Aile kodunu bilen kayıtları görebilir, kimseyle paylaşma.
- Supabase'in ücretsiz planı, 1 hafta hiç kullanılmayan projeyi uyutur. Uyuyan projeyi Supabase panelinden tek tıkla uyandırabilirsin. Kayıtlar bu sırada cihazda bekler.

## 4. Ebeveyn Paneli'nde neler var?

- Çözülen soru, doğruluk, bugünkü ve haftalık oynama süresi
- Son 14 günün oynama süresi grafiği
- Konu bazında başarı ve **zayıf konular** (hangi bölümün tekrar oynanması gerektiği önerisiyle)
- Son oturumlar ve son yanlışlar (verilen cevap ve doğrusu)
- **Dışa aktar:** kısa rapor (WhatsApp'a), CSV (Excel), JSON yedek
- Tüm bölümleri açma, ilerlemeyi sıfırlama, kayıtları silme, PIN değiştirme

PIN unutulursa "PIN'i unuttum" ile sıfırlanır. Kayıtlar silinmez, sıfırlama "Olaylar" listesine tarihiyle yazılır.

## 5. Yeni bölüm ya da soru eklemek

Yalnızca `icerik.js` dosyası düzenlenir; açıklamalar dosyanın başında yazıyor.

- Yeni bölge: `bolgeler` listesinin **sonuna** eklenir (dosyada hazır bir örnek var).
- Elle yazılmış soru: bölgeye `sabitSorular` eklenir.
- Değişiklikten sonra `surum` artırılır ve dosya GitHub'a yüklenir. Uygulama internete bağlanınca yeni sürümü kendiliğinden alır.

## 6. Aile ödülü, okuma ve araştırma durakları (sürüm 2.1)

- **Aile ödülü:** Ana sayfada ve haritada hedef olarak görünür. 8 bölgenin hepsi bitince kutlama ekranı çıkar. Yazıyı değiştirmek, kapatmak ve "Ödülü verdim" demek için Ebeveyn Paneli > Aile ödülü.
- **Ara duraklar:** Haritada bölgelerin arasında 7 isteğe bağlı durak var: 3 okuma (kısa Hamamcan hikayesi + anlama soruları), 3 araştırma (evde ölçüm, hamamböceği bilgisi, aile anketi), 1 gerçek kitap görevi. Bölgenin 1. bölümü geçilince açılır.
- **Kitap görevi:** Ebeveyn Paneli > Gerçek kitap görevi bölümüne kitap adını ve sayfa sayısını yazın. Demir okuyunca özetini gönderir, panelde "Onayla"ya basarsınız. Kendi telefonunuzdan da onaylayabilirsiniz.
- Yeni durak eklemek için `icerik.js` içindeki `duraklar` listesine yeni bir kayıt eklenir.
