# 📦 GitHub Paket Bilgileri

Bu proje GitHub'a push edilip başka bir Replit hesabına aktarılmaya hazır hale getirilmiştir.

## ✅ Dahil Edilen Dosyalar

### Kod Dosyaları
- ✅ `client/` - Tüm frontend kodu (React + Vite)
- ✅ `server/` - Tüm backend kodu (Express)
- ✅ `shared/` - Shared types ve database schema
- ✅ `package.json` - Tüm dependencies

### Konfigürasyon Dosyaları
- ✅ `.env.example` - Environment variables şablonu (GÜNCELLENDİ)
- ✅ `drizzle.config.ts` - Database ORM config
- ✅ `tsconfig.json` - TypeScript config
- ✅ `vite.config.ts` - Vite build config
- ✅ `tailwind.config.ts` - Tailwind CSS config
- ✅ `.gitignore` - Git ignore rules (secrets, backups)

### Dokümantasyon
- ✅ `README.md` - Ana proje dokümantasyonu (YENİ)
- ✅ `SETUP_GUIDE.md` - Detaylı kurulum rehberi (YENİ)
- ✅ `GITHUB_PACKAGE_INFO.md` - Bu dosya (YENİ)

### Database ve Data
- ✅ `shared/schema.ts` - Complete database schema (Drizzle ORM)
- ✅ `server/database-seed.ts` - Initial data seeder (YENİ)
- ❌ `database_backup.sql` - Dahil değil (.gitignore - 235MB)

### Scripts
- ✅ `restore-vize-site.sh` - Vize sitesini geri yükleme script'i
- ✅ Tüm backup dosyaları (home-vize-current-backup.tsx, vb.)

## 🚫 GitHub'a Gitmeyen Dosyalar (.gitignore)

Aşağıdaki dosyalar güvenlik ve boyut nedeniyle GitHub'a push edilmez:

```
# Environment & Secrets
.env
.env.local
.env.*.local

# Database Backups (235MB+)
database_backup.sql
*.sql.backup
*.dump

# User Uploads
uploads/
attached_assets/
data/

# Dependencies
node_modules/

# Build Output
dist/

# Logs
*.log

# IDE & OS
.vscode/
.idea/
.DS_Store

# Replit Specific
.replit
replit.nix
```

## 📋 Yeni Replit Hesabında Yapılması Gerekenler

### 1. GitHub'dan Import
```bash
1. Replit.com'da "Create Repl" tıklayın
2. "Import from GitHub" seçin
3. Repository URL'inizi girin
4. Import'a tıklayın
```

### 2. Database Setup
```bash
# Replit otomatik PostgreSQL sağlar
# Terminal'de çalıştırın:
npm run db:push
```

### 3. Environment Variables (Replit Secrets)

**Zorunlu değişkenler:**
```bash
DATABASE_URL=<replit-otomatik-saglar>
TAZAPAY_API_KEY=<sizin-key>
TAZAPAY_API_SECRET=<sizin-secret>
TAZAPAY_BASE_URL=https://service-sandbox.tazapay.com
SESSION_SECRET=<random-strong-string>
```

**Session Secret Oluşturma:**
```bash
# Replit terminal'de:
openssl rand -base64 32
```

**Opsiyonel değişkenler:**
```bash
SENDGRID_API_KEY=SG.xxx
SENDGRID_FROM_EMAIL=info@yourdomain.com
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### 4. Başlangıç Verilerini Yükle
```bash
# Ülkeler ve sigorta ürünlerini ekle
tsx server/database-seed.ts
```

### 5. Çalıştır
```bash
npm run dev
# veya Replit'te "Run" butonuna tıkla
```

## 🔑 Gerekli API Anahtarları

### Tazapay (Zorunlu)
- 🌐 Website: https://tazapay.com
- 📧 Kayıt olun ve dashboard'dan API key alın
- 🧪 Sandbox mode (test için)
- 💰 Production mode (canlı için)

### SendGrid (Opsiyonel)
- 🌐 Website: https://sendgrid.com
- 📧 Email gönderimi için
- ✅ Sender email doğrulaması gerekli

### Google Analytics (Opsiyonel)
- 🌐 Website: https://analytics.google.com
- 📊 Ziyaretçi takibi için
- 🔑 Measurement ID gerekli

## 📊 Database Schema Özeti

Proje 5 ana tablo kullanır:

| Tablo | Açıklama | Önemli Kolonlar |
|-------|----------|-----------------|
| `countries` | Ülke bilgileri | code, name, scenario, visaFee |
| `applications` | E-vize başvuruları | applicationNumber, email, status |
| `insurance_products` | Sigorta ürünleri | name, price, coverage |
| `insurance_applications` | Sigorta başvuruları | applicationNumber, email |
| `chat_messages` | Canlı destek | sessionId, message, sender |

Detaylı schema: `shared/schema.ts`

## 🔄 Migration Stratejisi

### Database Backup YOK ama Schema VAR:

1. **Schema kullanımı** (Önerilen):
   ```bash
   npm run db:push
   tsx server/database-seed.ts
   ```

2. **Manuel veri girişi**:
   - Admin panel üzerinden
   - API endpoints ile

3. **Production'dan import**:
   ```bash
   # Production DB'den export
   pg_dump $PRODUCTION_DB_URL > backup.sql
   
   # Yeni Replit'e import
   psql $DATABASE_URL < backup.sql
   ```

## 🚨 Önemli Güvenlik Notları

⚠️ **ASLA GitHub'a Push Etmeyin:**
- `.env` dosyası
- API keys veya secrets
- Database backup dosyaları
- User uploads veya sensitive data

✅ **Her Zaman:**
- `.gitignore` dosyasını kontrol edin
- Secrets'ı Replit Secrets'ta saklayın
- Production'da güçlü SESSION_SECRET kullanın
- HTTPS kullanın (Replit otomatik)

## 📝 Kontrol Listesi

Import öncesi:
- [ ] `.env.example` dosyası güncel
- [ ] README.md eksiksiz
- [ ] SETUP_GUIDE.md mevcut
- [ ] Database seed script çalışıyor
- [ ] .gitignore doğru yapılandırılmış
- [ ] Tüm sensitive data ignore edilmiş

Import sonrası (Yeni Replit):
- [ ] GitHub'dan import edildi
- [ ] PostgreSQL database oluşturuldu
- [ ] Environment variables eklendi
- [ ] `npm run db:push` çalıştırıldı
- [ ] `database-seed.ts` çalıştırıldı (opsiyonel)
- [ ] Uygulama başarıyla çalışıyor

## 🆘 Destek

Sorun yaşarsanız:

1. **SETUP_GUIDE.md** dosyasını inceleyin
2. **README.md** troubleshooting bölümüne bakın
3. Replit console loglarını kontrol edin
4. Environment variables'ı doğrulayın

## 📞 İletişim

- 📧 Email: info@euramedglobal.com
- 💬 Live Chat: Uygulama içinde

---

**Hazırlayan:** AI Assistant  
**Tarih:** Ekim 17, 2024  
**Paket Versiyonu:** 1.0  
**Status:** ✅ GitHub'a Push Hazır
