# Sahil Pazarı: mağazaya yükleme rehberi

Oyun mağazalara hazır. Bu rehberdeki adımları senin yapman gerekiyor, çünkü mağaza hesapları senin adına açılır ve uygulamayı senin imzalaman gerekir.

## Hazır olanlar

- `app/` klasörü: Android ve iOS projeleri (Capacitor 9). Oyun uygulamanın içinde, internetsiz çalışır.
- Uygulama kimliği: `com.cagilozel.sahilpazari`. Mağazaya bir kez yüklendikten sonra **değiştirilemez**. Başka bir kimlik istiyorsan ilk yüklemeden önce `app/capacitor.config.json` dosyasında değiştir.
- İkonlar ve açılış ekranı her iki platform için üretildi.
- Dikey ekran kilidi. iOS'ta yalnızca iPhone hedefleniyor (iPad'de de çalışır, ama iPad ekran görüntüsü istenmez).
- Android hedefi API 37, en düşük Android 8.0 (API 26).
- Gizlilik politikası: https://cagilozel.github.io/sahil-pazari/privacy.html
- Mağaza metinleri ve form cevapları: `store/MAGAZA-METINLERI.md`
- İkon, tanıtım afişi ve ekran görüntüleri: `store/` klasörü

## Bir kez kurulacaklar

Bilgisayarda Node.js var. Bunlara ek olarak:

- **Android için:** [Android Studio](https://developer.android.com/studio). Java da içinde geliyor.
- **iOS için:** Xcode yüklü bir **Mac**. iOS uygulaması Windows'ta derlenemez. Mac'in yoksa Codemagic ya da Ionic Appflow gibi bulut derleme servisleri kullanılabilir.

## Google Play

1. **Geliştirici hesabı:** https://play.google.com/console adresinden hesap aç. Tek seferlik 25 dolar ödenir ve kimlik doğrulaması yapılır.
2. **Uygulamayı derle:**
   ```
   cd app
   npm install
   npm run android
   ```
   Android Studio açılır. İlk açılışta Gradle'ın indirme yapmasını bekle.
3. **İmzalı paket:** Android Studio'da *Build → Generate Signed App Bundle or APK → Android App Bundle*.
   - "Create new" ile bir **yükleme anahtarı** (keystore) oluştur.
   - ⚠️ Bu dosyayı ve şifresini güvenli bir yerde sakla, yedekle. Kaybedersen güncelleme yüklemek için Google desteğiyle uğraşman gerekir. Bu dosyayı GitHub'a koyma; `.gitignore` zaten engelliyor.
   - Varyant: **release**. Çıktı `app/android/app/release/app-release.aab` dosyası olur.
4. **Play Console'da uygulama oluştur:** ad "Sahil Pazarı: Meyve Eşleştir", tür Oyun, ücretsiz.
5. **Mağaza girişi:** `MAGAZA-METINLERI.md` içindeki metinleri ve `store/` klasöründeki görselleri yükle.
6. **Uygulama içeriği:** gizlilik politikası adresi, reklam yok, veri güvenliği "veri toplanmıyor", içerik derecelendirme anketi, hedef kitle. Cevaplar `MAGAZA-METINLERI.md` dosyasında.
7. **Test kuralı:** 13 Kasım 2023'ten sonra açılan **kişisel** hesaplar, yayından önce bir **kapalı test** yapmak zorunda: en az 12 test kullanıcısı, 14 gün boyunca. Kapalı test kanalına `.aab` dosyasını yükle, 12 kişiyi davet et, 14 gün sonra üretime geçiş başvurusu yap. Şirket hesaplarında bu kural yok.
8. **Üretim:** inceleme genelde birkaç gün sürer.

## App Store

1. **Apple Developer Program:** https://developer.apple.com/programs/ (yıllık 99 dolar).
2. **Mac'te projeyi aç:**
   ```
   git clone https://github.com/cagilozel/sahil-pazari.git
   cd sahil-pazari/app
   npm install
   npm run ios
   ```
   `npm run ios` komutu iOS projesini eşitler ve Xcode'u açar.
3. **Xcode:** *App* hedefi → *Signing & Capabilities*.
   - *Team* olarak kendi geliştirici hesabını seç.
   - Bundle Identifier `com.cagilozel.sahilpazari` olmalı.
4. Gerçek bir iPhone'da ya da simülatörde bir kez çalıştırıp dene.
5. **Yükleme:** *Product → Archive*. Organizer penceresinde *Distribute App → App Store Connect → Upload*.
6. **App Store Connect:** https://appstoreconnect.apple.com
   - Yeni uygulama oluştur, aynı Bundle ID'yi seç.
   - Metinleri, anahtar kelimeleri ve `screenshots/appstore-6.7in` görsellerini yükle.
   - Uygulama gizliliği: "Data Not Collected". Yaş: 4+.
   - Yüklediğin derlemeyi seç ve *Submit for Review*. İnceleme genelde 1–3 gün sürer.

## Güncelleme yayınlamak

1. Oyunu `index.html` dosyasında değiştir.
2. Sürüm numarasını artır:
   - **Android:** `app/android/app/build.gradle` dosyasında `versionCode` (1 → 2) ve `versionName` (1.0.0 → 1.0.1).
   - **iOS:** Xcode'da *General → Version / Build*.
3. `cd app && npm run sync` (oyun dosyasını uygulamaya kopyalar).
4. Yukarıdaki imzala ve yükle adımlarını tekrarla.
