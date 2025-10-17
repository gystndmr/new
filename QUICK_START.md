# ⚡ Hızlı Başlangıç - 5 Dakikada Çalıştır

## 🎯 GitHub'dan Yeni Replit'e Aktarma

### Adım 1: GitHub'a Push (Şu Anki Replit)
```bash
# Bu projeyi GitHub'a push edin
git add .
git commit -m "Complete project with database schema and docs"
git push origin main
```

### Adım 2: Yeni Replit'te Import
1. https://replit.com'a gidin
2. **"Create Repl"** tıklayın
3. **"Import from GitHub"** seçin
4. GitHub repository URL'inizi girin
5. **"Import"** tıklayın

### Adım 3: Secrets Ekle (⚙️ Tools → Secrets)

**Zorunlu - Bu 4'ü mutlaka ekleyin:**
```
DATABASE_URL → Replit otomatik sağlar (zaten ekli olacak)
TAZAPAY_API_KEY → sizin Tazapay key'iniz
TAZAPAY_API_SECRET → sizin Tazapay secret'ınız
SESSION_SECRET → güçlü random string
```

**Session Secret oluştur:**
```bash
# Replit Shell'de:
openssl rand -base64 32
# Çıktıyı kopyala ve SESSION_SECRET olarak ekle
```

### Adım 4: Database Kur
```bash
# Replit Shell'de bu 2 komutu çalıştır:
npm run db:push
tsx server/database-seed.ts
```

### Adım 5: Çalıştır
```
Replit'te "Run" butonuna bas
```

## ✅ Başarı Kontrolü

Uygulama çalışıyorsa görmelisiniz:
- ✅ Ana sayfa yüklendi
- ✅ Database bağlantısı OK
- ✅ Ülke listesi görünüyor

## 🚨 Hata Alırsanız

### "DATABASE_URL not found"
→ Replit'te Database sekmesinden PostgreSQL oluşturun

### "TAZAPAY_API_KEY not found"  
→ Secrets'a Tazapay anahtarlarınızı ekleyin

### "Port already in use"
```bash
pkill -f "tsx server"
npm run dev
```

## 🔑 API Anahtarları Nereden Alınır?

**Tazapay (Zorunlu):**
- https://tazapay.com → Sign up
- Dashboard → API Keys
- Sandbox key'leri kullanın (test için)

**SendGrid (Opsiyonel - Email için):**
- https://sendgrid.com → Sign up
- Settings → API Keys
- Create API Key

## 📁 Önemli Dosyalar

- `README.md` - Ana dokümantasyon
- `SETUP_GUIDE.md` - Detaylı kurulum
- `.env.example` - Tüm environment variables
- `shared/schema.ts` - Database şeması
- `server/database-seed.ts` - Başlangıç verileri

## 🎉 Hepsi Bu Kadar!

5 dakikada projeniz yeni Replit'te çalışacak.

Detaylı bilgi: [SETUP_GUIDE.md](SETUP_GUIDE.md)
