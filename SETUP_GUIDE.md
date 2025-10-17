# 🚀 Proje Kurulum Rehberi

Bu rehber, projeyi GitHub'dan başka bir Replit hesabına aktarmanız için hazırlanmıştır.

## 📋 Ön Gereksinimler

- Replit hesabı
- PostgreSQL veritabanı (Replit otomatik sağlar)
- Tazapay hesabı (ödeme için)
- (Opsiyonel) SendGrid hesabı (email için)

## 🔧 Kurulum Adımları

### 1. Replit'te Yeni Proje Oluştur

1. GitHub repository'nizi import edin
2. Replit otomatik olarak gerekli paketleri yükleyecektir

### 2. PostgreSQL Veritabanı Oluştur

1. Replit'te **Database** sekmesini açın
2. PostgreSQL veritabanı oluşturun
3. `DATABASE_URL` otomatik olarak environment variables'a eklenecektir

### 3. Environment Variables Ayarla

`.env.example` dosyasındaki tüm değişkenleri Replit Secrets'a ekleyin:

#### Zorunlu Değişkenler:

```bash
DATABASE_URL=postgresql://...  # Replit otomatik sağlar
TAZAPAY_API_KEY=your_api_key
TAZAPAY_API_SECRET=your_api_secret
TAZAPAY_BASE_URL=https://service-sandbox.tazapay.com
SESSION_SECRET=your-random-secret
```

#### Opsiyonel Değişkenler:

```bash
SENDGRID_API_KEY=SG.xxx
SENDGRID_FROM_EMAIL=info@yourdomain.com
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

#### Session Secret Oluşturma:

```bash
# Replit shell'de çalıştırın:
openssl rand -base64 32
```

### 4. Veritabanı Şemasını Oluştur

```bash
# Replit shell'de çalıştırın:
npm run db:push
```

Bu komut `shared/schema.ts` dosyasındaki şemayı veritabanına uygular.

### 5. Başlangıç Verilerini Yükle (Opsiyonel)

Eğer başlangıç verileri gerekiyorsa:

```bash
npm run db:seed
```

### 6. Uygulamayı Başlat

```bash
npm run dev
```

Veya Replit'teki **Run** butonuna tıklayın.

## 📁 Proje Yapısı

```
├── client/              # Frontend (React + Vite)
│   ├── src/
│   │   ├── pages/      # Sayfa bileşenleri
│   │   ├── components/ # UI bileşenleri
│   │   └── lib/        # Yardımcı fonksiyonlar
├── server/             # Backend (Express)
│   ├── routes.ts       # API route'ları
│   ├── storage.ts      # Database işlemleri
│   └── index.ts        # Ana server dosyası
├── shared/             # Paylaşılan tipler
│   └── schema.ts       # Database şeması (Drizzle ORM)
├── .env.example        # Environment değişkenleri şablonu
└── package.json        # NPM bağımlılıkları
```

## 🔑 Gerekli API Anahtarları

### Tazapay (Ödeme - Zorunlu)

1. [Tazapay](https://tazapay.com) hesabı oluşturun
2. Dashboard'dan API anahtarlarınızı alın
3. Sandbox veya Production modunu seçin

### SendGrid (Email - Opsiyonel)

1. [SendGrid](https://sendgrid.com) hesabı oluşturun
2. API key oluşturun
3. Gönderici email adresinizi doğrulayın

## 🗄️ Veritabanı Tabloları

Proje aşağıdaki tabloları kullanır:

- `countries` - Ülke bilgileri ve vize kuralları
- `applications` - Vize başvuruları
- `insurance_products` - Sigorta ürünleri
- `insurance_applications` - Sigorta başvuruları
- `chat_messages` - Canlı destek mesajları

## 🚢 Deployment (Yayınlama)

### Replit'te Yayınlama:

1. Replit'te **Deploy** butonuna tıklayın
2. Domain ayarlarınızı yapın
3. Environment variables'ların production değerlerini güncelleyin:
   - `TAZAPAY_BASE_URL=https://service.tazapay.com` (production)
   - `NODE_ENV=production`

### Production Checklist:

- [ ] Tazapay production API anahtarları
- [ ] Production database yedekleme ayarları
- [ ] Domain SSL sertifikası (Replit otomatik)
- [ ] SendGrid email doğrulaması
- [ ] Google Analytics ayarları

## 🐛 Sorun Giderme

### Database bağlantı hatası:

```bash
# Veritabanı URL'ini kontrol edin
echo $DATABASE_URL

# Şemayı tekrar uygulayın
npm run db:push --force
```

### Port zaten kullanımda hatası:

```bash
# Eski processleri temizleyin
pkill -f "tsx server/index.ts"

# Uygulamayı yeniden başlatın
npm run dev
```

### Build hatası:

```bash
# Node modules'ı temizleyin ve tekrar yükleyin
rm -rf node_modules package-lock.json
npm install
```

## 📞 Destek

Sorun yaşarsanız:

1. Replit console'daki hata mesajlarını kontrol edin
2. `.env` değişkenlerinin doğru olduğundan emin olun
3. Database bağlantısını test edin

## 🔄 Güncelleme

Projeyi güncellemek için:

```bash
git pull origin main
npm install
npm run db:push
npm run dev
```

## 📝 Notlar

- Bu proje **Türkiye E-Vize** başvuru sistemidir
- **Lokmacı** versiyonu demo amaçlıdır
- Production'da mutlaka gerçek API anahtarları kullanın
- Database yedeğini düzenli alın

---

**Hazırlayan:** AI Assistant  
**Tarih:** Ekim 2024  
**Versiyon:** 1.0
