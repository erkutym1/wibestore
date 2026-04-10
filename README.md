# WibeStore 🛒

WibeStore, Next.js kullanılarak geliştirilmiş modern bir e-ticaret web uygulamasıdır. Proje, yüksek performans, sürdürülebilir kod yapısı ve kullanıcı dostu bir arayüz hedefleyerek geliştirilmiştir.

## 🚀 Proje Tanımı
WibeStore, kullanıcıların ürünleri listeleyebildiği, detaylarını inceleyebildiği ve sepetlerine ekleyebildiği kapsamlı bir alışveriş deneyimi sunar. Proje, modern web teknolojilerini kullanarak hızlı ve akıcı bir kullanıcı deneyimi sağlamayı amaçlar.

### Ana Ekranlar:
- **Ürün Listeleme (Home):** Tüm ürünlerin kategorize edildiği ana sayfa.
- **Ürün Detay:** Ürünün özelliklerinin ve açıklamalarının yer aldığı detay sayfası.
- **Sepet (Cart):** Eklenen ürünlerin yönetildiği ve ödeme adımına hazırlık yapılan ekran.
- **Kategori Sayfaları:** Casual, Formal, Gym ve Party gibi özel kategoriler.

---

## 🛠 Kullanılan Teknolojiler
- **Framework:** [Next.js (App Router)](https://nextjs.org/)
- **State Yönetimi:** [Zustand](https://zustand-demo.pmnd.rs/) (Sepet ve global durum yönetimi için)
- **API Entegrasyonu:** [TanStack Query (React Query)](https://tanstack.com/query/latest) & [Axios](https://axios-http.com/)
- **API Kod Üretimi:** [openapi-react-query-codegen](https://www.npmjs.com/package/openapi-react-query-codegen)
- **Stil Yönetimi:** [Tailwind CSS](https://tailwindcss.com/)
- **Uluslararasılaştırma (i18n):** [next-intl](https://next-intl.dev/)
- **İkonlar:** [Lucide React](https://lucide.dev/)
- **Tip Güvenliği:** [TypeScript](https://www.typescriptlang.org/)

---

## 📦 Kurulum ve Çalıştırma

### Gereksinimler
- Node.js (v18.0.0 veya üzeri)
- npm veya yarn

### Adımlar
1. **Projeyi Klonlayın:**
   ```bash
   git clone <repo-url>
   cd wibestore
   ```

2. **Bağımlılıkları Yükleyin:**
   ```bash
   npm install
   ```

3. **Çevresel Değişkenleri Ayarlayın:**
   `.env` dosyasını oluşturun (veya mevcut olanı kontrol edin):
   ```env
   NEXT_PUBLIC_API_BASE_URL=https://fakestoreapiserver.reactbd.org/api
   ```

4. **Geliştirme Sunucusunu Başlatın:**
   ```bash
   npm run dev
   ```
   Web tarayıcınızda [http://localhost:3000](http://localhost:3000) adresine gidin.

5. **API Hooklarını Üretin (Opsiyonel):**
   `openapi.json` dosyasında bir değişiklik yaparsanız:
   ```bash
   npm run codegen
   ```

---

## 🏗 Mimari ve Bileşen Yapısı

### Klasör Yapısı
- `src/app`: Sayfa yönlendirmeleri ve layoutlar (Next.js App Router).
- `src/components`: Tekrar kullanılabilir UI bileşenleri.
- `src/store`: Zustand store tanımları (Örn: `useCartStore.ts`).
- `src/api`: `openapi-react-query-codegen` ile üretilmiş otomatik API hookları.
- `src/hooks`: Kişiselleştirilmiş React hookları.
- `src/providers`: Uygulama genelinde kullanılan context providerlar.
- `messages`: Çoklu dil (i18n) destek dosyaları.

### Yaklaşım
- **API → Store → Component:** Veriler TanStack Query ile çekilir, global durum gerektiren veriler (sepet gibi) Zustand ile yönetilir.
- **Modülerlik:** Her feature kendi bileşenleri ve mantığı ile organize edilmiştir.

---

## 🌍 API ve Veri Yönetimi
- **Veri Çekme:** Tüm API istekleri `Axios` ile yapılır ve `TanStack Query` ile önbelleğe alınır.
- **Hata Yönetimi:** Global `error.tsx` ve API seviyesinde try-catch blokları ile yönetilir.
- **Loading Durumları:** Kullanıcı deneyimini artırmak için skeleton veya loading spinnerlar kullanılır.

---

## ✨ Özellikler
- ✅ **Ürün Listeleme:** Dinamik veri çekme ve listeleme.
- ✅ **Ürün Detay:** Detaylı ürün bilgisi ve sepete ekleme butonu.
- ✅ **Gelişmiş Sepet Yönetimi:** Ürün ekleme, çıkarma, miktar güncelleme ve toplam fiyat hesaplama.
- ✅ **Çoklu Dil Desteği:** `next-intl` ile kapsamlı i18n entegrasyonu.
- ✅ **Responsive Tasarım:** Tüm cihazlarda kusursuz görünüm.
- ✅ **Hızlı Gezinme:** Next.js optimizasyonları ile sayfalar arası anlık geçiş.

---

## 📝 Varsayımlar
- API'den dönen veri yapısının `openapi.json` ile uyumlu olduğu varsayılmıştır.
- Local storage, sepet verilerini kalıcı hale getirmek için (Zustand persist) kullanılmıştır.

---

## 🖼 Görseller ve Demo
### Masaüstü Görünümleri
<div align="center">
  <img src="screenshots/desktop-ss (1).png" width="45%" />
  <img src="screenshots/desktop-ss (2).png" width="45%" />
  <img src="screenshots/desktop-ss (3).png" width="45%" />
  <img src="screenshots/desktop-ss (4).png" width="45%" />
  <img src="screenshots/desktop-ss (5).png" width="45%" />
  <img src="screenshots/desktop-ss (6).png" width="45%" />
</div>

### Mobil Görünümleri
<div align="center">
  <img src="screenshots/mobil-ss (1).png" width="30%" />
  <img src="screenshots/mobil-ss (2).png" width="30%" />
  <img src="screenshots/mobil-ss (3).png" width="30%" />
  <img src="screenshots/mobil-ss (4).png" width="30%" />
  <img src="screenshots/mobil-ss (5).png" width="30%" />
  <img src="screenshots/mobil-ss (6).png" width="30%" />
</div>



---

## 📄 Lisans
Bu proje [MIT](LICENSE) lisansı ile korunmaktadır.
