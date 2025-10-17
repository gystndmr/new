# 🇹🇷 Turkey E-Visa Application System

Modern, full-stack web uygulaması - Türkiye elektronik vize başvuru sistemi. Tazapay ödeme entegrasyonu, sigorta satış sistemi ve canlı destek ile tam özellikli çözüm.

## 🎯 Özellikler

- ✅ **Çoklu Ülke Desteği**: 206+ ülke ile otomatik vize senaryoları
- 💳 **Tazapay Ödeme**: Güvenli ödeme işleme sistemi
- 🏥 **Seyahat Sigortası**: Entegre sigorta satış platformu
- 💬 **Canlı Destek**: Real-time chat sistemi
- 📧 **Email Bildirimleri**: SendGrid ile otomatik emailler
- 🔒 **Güvenli Session**: Express session yönetimi
- 📱 **Responsive Tasarım**: Mobil uyumlu modern UI
- 🌍 **Çoklu Dil**: İngilizce, Türkçe ve daha fazlası

## 🚀 Hızlı Başlangıç (Replit)

### 1. GitHub'dan Replit'e Import

1. Bu repository'yi GitHub hesabınıza fork/clone edin
2. [Replit](https://replit.com)'te yeni Repl oluşturun
3. "Import from GitHub" seçeneğini kullanın
4. Repository'nizi seçin ve import edin

### 2. Database Kurulumu

Replit otomatik olarak PostgreSQL veritabanı sağlar:

```bash
# Replit Shell'de çalıştırın:
npm run db:push
```

### 3. Environment Variables

Replit Secrets'a (🔐 Tools > Secrets) şu değişkenleri ekleyin:

**Zorunlu:**
```bash
DATABASE_URL=<replit-otomatik-saglar>
TAZAPAY_API_KEY=your_api_key
TAZAPAY_API_SECRET=your_api_secret
SESSION_SECRET=<random-string>
```

**Opsiyonel:**
```bash
SENDGRID_API_KEY=SG.xxx
VITE_GA_MEASUREMENT_ID=G-xxx
```

Detaylar için: [.env.example](.env.example) ve [SETUP_GUIDE.md](SETUP_GUIDE.md)

### 4. Başlangıç Verileri (Opsiyonel)

```bash
# Ülkeler ve sigorta ürünlerini ekle
tsx server/database-seed.ts
```

### 5. Uygulamayı Çalıştır

Replit'te "Run" butonuna tıklayın veya:

```bash
npm run dev
```

## 📁 Proje Yapısı

```
├── client/              # Frontend (React + Vite)
│   ├── src/
│   │   ├── pages/      # Sayfa bileşenleri
│   │   ├── components/ # UI bileşenleri (shadcn/ui)
│   │   ├── lib/        # Utilities
│   │   └── contexts/   # React contexts (Language, etc.)
│
├── server/             # Backend (Express)
│   ├── routes.ts       # API endpoints
│   ├── storage.ts      # Database operations
│   ├── db.ts          # Drizzle ORM connection
│   ├── database-seed.ts # Initial data seeder
│   └── index.ts        # Server entry
│
├── shared/             # Shared types
│   └── schema.ts       # Drizzle ORM schema (DB models)
│
├── .env.example        # Environment template
├── SETUP_GUIDE.md     # Detaylı kurulum rehberi
└── drizzle.config.ts   # Drizzle ORM config
```

## 🛠️ Teknoloji Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **TanStack Query** - Data fetching
- **Wouter** - Routing

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **Drizzle ORM** - Database ORM
- **PostgreSQL** - Database
- **Tazapay** - Payment gateway
- **SendGrid** - Email service

## 📚 Önemli Dosyalar

| Dosya | Açıklama |
|-------|----------|
| `SETUP_GUIDE.md` | Detaylı kurulum talimatları |
| `.env.example` | Environment değişkenleri şablonu |
| `shared/schema.ts` | Database şeması ve modeller |
| `server/database-seed.ts` | Başlangıç verileri script |
| `restore-vize-site.sh` | Vize sitesini geri yükleme |

## 🗄️ Database Şeması

Proje şu tabloları kullanır:

- **countries** - Ülke bilgileri ve vize kuralları (scenario, fees, etc.)
- **applications** - E-vize başvuruları
- **insurance_products** - Sigorta ürün kataloğu
- **insurance_applications** - Sigorta başvuruları
- **chat_messages** - Canlı destek mesajları

Schema detayları: [shared/schema.ts](shared/schema.ts)

## 🔐 API Anahtarları

### 1. Tazapay (Zorunlu - Ödeme)
- Kayıt: https://tazapay.com
- Sandbox: Test için
- Production: Canlı ödemeler için

### 2. SendGrid (Opsiyonel - Email)
- Kayıt: https://sendgrid.com
- Email gönderimi için API key

### 3. Google Analytics (Opsiyonel - Analytics)
- Measurement ID gerekli

## 🚢 Production Deployment

### Replit'te Yayınlama:

1. Replit'te **Deploy** sekmesini açın
2. "Deploy" butonuna tıklayın
3. Custom domain ekleyin (opsiyonel)
4. Production secrets'ı güncelleyin:

```bash
NODE_ENV=production
TAZAPAY_BASE_URL=https://service.tazapay.com  # Production URL
```

### Production Checklist:

- [ ] Tazapay production API keys
- [ ] SendGrid verified sender email
- [ ] Database backup stratejisi
- [ ] SSL certificate (Replit otomatik)
- [ ] Google Analytics setup
- [ ] Error monitoring/logging
- [ ] Performance optimization

## 🧪 Development Commands

```bash
# Development modda çalıştır
npm run dev

# TypeScript type checking
npm run check

# Database schema push
npm run db:push

# Database seed (başlangıç verileri)
tsx server/database-seed.ts

# Production build
npm run build
npm start
```

## 🐛 Sorun Giderme

### Database Bağlantı Hatası
```bash
# URL'i kontrol et
echo $DATABASE_URL

# Schema'yı zorla push et
npm run db:push --force
```

### Port Kullanımda Hatası
```bash
# Eski process'leri temizle
pkill -f "tsx server/index.ts"

# Yeniden başlat
npm run dev
```

### Build Hatası
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Environment Variables Hatası
```bash
# Replit Secrets'ı kontrol et
# Zorunlu değişkenlerin hepsinin ekli olduğundan emin olun
```

## 🔄 Site Versiyonları

Bu proje iki versiyona sahip:

1. **Vize Sitesi** (Ana) - E-vize başvuru sistemi
2. **Lokmacı Sitesi** (Demo) - Test/demo amaçlı

### Vize Sitesine Dönmek için:

```bash
chmod +x restore-vize-site.sh
./restore-vize-site.sh
```

## 📝 Önemli Notlar

⚠️ **Production için:**
- Mutlaka gerçek API anahtarları kullanın
- Düzenli database backup alın
- SSL/HTTPS kullanın (Replit otomatik)
- Error monitoring ekleyin
- Rate limiting yapılandırın

📌 **Database Backup:**
- `database_backup.sql` GitHub'a push edilmez (.gitignore)
- Bunun yerine `npm run db:push` ve seed script kullanın
- Production'da düzenli backup stratejisi oluşturun

🔒 **Security:**
- `.env` dosyası asla commit edilmez
- API keys Replit Secrets'ta saklanır
- Session secret güçlü olmalı

## 📄 Lisans

MIT License - Detaylar için LICENSE dosyasına bakın

## 🤝 Katkıda Bulunma

1. Bu repo'yu fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

## 🆘 Destek

Sorun yaşıyorsanız:

1. [SETUP_GUIDE.md](SETUP_GUIDE.md) dosyasını inceleyin
2. Replit console loglarını kontrol edin
3. Environment variables'ı doğrulayın
4. Database bağlantısını test edin

## 📚 Ek Kaynaklar

- [Drizzle ORM Docs](https://orm.drizzle.team/)
- [Tazapay API Docs](https://tazapay.com/docs)
- [Replit Docs](https://docs.replit.com/)
- [shadcn/ui Components](https://ui.shadcn.com/)

---

**Proje Durumu:** ✅ Production Ready  
**Son Güncelleme:** Ekim 2024  
**Platform:** Replit Optimized
