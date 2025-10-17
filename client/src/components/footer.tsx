import { Link } from "wouter";
import { Phone, MapPin, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-neutral-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold mb-4 text-orange-400">🍯 Seyyar Lokmacı</h3>
            <p className="text-sm text-gray-300 mb-4">
              Geleneksel tariflerimizle hazırlanan, taze ve sıcacık lokmalarımızı her gün farklı lokasyonlarda sizlere sunuyoruz.
            </p>
          </div>
          
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold mb-4">İletişim</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center justify-center md:justify-start gap-2">
                <Phone className="h-4 w-4 text-orange-400" />
                <a href="tel:05370625550" className="hover:text-orange-400 transition-colors">
                  05370625550
                </a>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2">
                <MapPin className="h-4 w-4 text-orange-400" />
                <span>Her gün farklı lokasyonlarda</span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2">
                <Clock className="h-4 w-4 text-orange-400" />
                <span>09:00 - 22:00</span>
              </li>
            </ul>
          </div>
          
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold mb-4">Çeşitlerimiz</h3>
            <ul className="space-y-2 text-sm">
              <li>🍯 Klasik Ballı Lokma</li>
              <li>🍫 Çikolatalı Lokma</li>
              <li>🍓 Meyveli Lokma</li>
              <li>🌰 Fındıklı Lokma</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-neutral-700 text-center">
          <p className="text-sm text-gray-400">
            © 2024 Seyyar Lokmacı. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
