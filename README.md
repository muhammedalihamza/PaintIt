# PaintIt

Berre için iPad, Apple Pencil, dokunmatik ekran ve mouse destekli çizim stüdyosu.

## Yerel olarak çalıştır

Proje klasöründe:

```powershell
python -m http.server 8000 --directory public
```

Tarayıcıda `http://localhost:8000` adresini aç. Dosyayı doğrudan file:// ile açma; JavaScript modülleri için HTTP gerekir. İnternet bağlantısı yokken IndexedDB üzerinden cihaz içi çizim kaydı ve galeri kullanılabilir.

## Firebase kurulumu

1. https://console.firebase.google.com/ üzerinden PaintIt adlı bir Firebase projesi oluştur (veya yalnızca PaintIt için ayrılmış mevcut bir proje seç). Ücretli plan gerektirmeden başlamak için Spark planını kullan.
2. Project settings > General > Your apps > Web app ile web uygulaması ekle. Firebase SDK yapılandırmasındaki değerleri `public/firebase-config.js` içindeki nesneye kopyala. Bu değerler web istemcisi yapılandırmasıdır; Admin SDK servis hesabı anahtarını kesinlikle ekleme.
3. Authentication > Sign-in method > Email/Password yöntemini etkinleştir.
4. Firestore Database > Create database ile Standard edition ve production mode'u seç. Veri konumunu kendi ihtiyaçlarına göre belirle (sonradan kolay değişmez).
5. CLI oturumunu yenile:

```powershell
firebase login --reauth
firebase projects:list
firebase use --add
```

6. PaintIt projesini seçtikten sonra:

```powershell
firebase deploy --only firestore:rules,firestore:indexes,hosting
```

Hosting adresini CLI gösterecektir. Authentication > Settings > Authorized domains bölümünde yayın adresinin yetkili olduğunu doğrula. GitHub Pages kullanacaksan ilgili alan adını ayrıca ekle.

## Veri ve gizlilik

- Çizim katmanları PNG verisi olarak cihazda tutulur. Değişiklikler IndexedDB'ye otomatik kaydedilir; Kaydet düğmesi girişli kullanıcı için Firebase'e de kaydeder.
- Firestore'daki çizim meta verisi ve sürümlenmiş parçalar ayrı dokümanlardır. Yalnızca çizimin sahibi yazabilir; public çizimlerin yalnızca yayınlanan sürümü herkese okunabilir.
- Varsayılan görünürlük private'dır. Yayınlamak için public seçip buluta kaydet.
- Firebase Storage veya kredi kartı zorunluluğu yoktur. Büyük çizimlerde Firestore okuma/yazma kotasına ve tarayıcı depolama sınırlarına dikkat et.
- Yerel kayıtlar aynı tarayıcı profilinde saklanır; tarayıcı verilerini silmek onları siler. Önemli çizimleri dışa aktar veya buluta kaydet.
- iPad'de Safari ile açıp ana ekrana ekleyebilirsin. Apple Pencil basıncı tarayıcının Pointer Events desteğine bağlıdır.

## Dosyalar

- public/index.html: stüdyo, galeri, hesap arayüzü
- public/style.css: responsive pastel görünüm
- public/app.js: Canvas editörü, katmanlar, local kayıt, Firebase entegrasyonu
- public/firebase-config.js: Firebase Web SDK ayarları
- firestore.rules: sahiplik ve görünürlük güvenlik kuralları
- firebase.json: Firestore ve Hosting dağıtım ayarları

Kurulum durumu: paintit-2b852 projesi Spark planında oluşturuldu. PaintIt Web uygulaması kaydedildi, config dosyası dolduruldu, Email/Password etkinleştirildi ve europe-west3 bölgesindeki Firestore (default) veritabanında güvenlik kuralları yayınlandı. Firebase Hosting dağıtımı Cloud Shell üzerinden tamamlandı: https://paintit-2b852.web.app. Canlı sitede çizim, geri alma, yerel kayıt, galeri ve kayıtlı çizimi yeniden açma doğrulandı.


