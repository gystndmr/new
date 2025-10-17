#!/bin/bash

echo "🔄 Vize sitesini geri getiriliyor..."

# Ana sayfayı geri yükle
if [ -f "client/src/pages/home-vize-current-backup.tsx" ]; then
  cp client/src/pages/home-vize-current-backup.tsx client/src/pages/home.tsx
  echo "✅ Ana sayfa geri yüklendi"
fi

# App.tsx'i geri yükle  
if [ -f "client/src/App-vize-backup.tsx" ]; then
  cp client/src/App-vize-backup.tsx client/src/App.tsx
  echo "✅ App.tsx geri yüklendi"
fi

# Header'ı geri yükle
if [ -f "client/src/components/header-vize-backup.tsx" ]; then
  cp client/src/components/header-vize-backup.tsx client/src/components/header.tsx
  echo "✅ Header geri yüklendi"
fi

# Footer'ı geri yükle
if [ -f "client/src/components/footer-vize-backup-current.tsx" ]; then
  cp client/src/components/footer-vize-backup-current.tsx client/src/components/footer.tsx
  echo "✅ Footer geri yüklendi"
fi

echo "✨ Vize sitesi başarıyla geri getirildi!"
