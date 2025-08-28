import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { RefreshCw, DollarSign, Euro, PoundSterling } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/toaster';
import { toast } from '@/components/ui/use-toast';
import CurrencyConverter from '@/components/CurrencyConverter';
import AllCurrenciesList from '@/components/AllCurrenciesList';
import FavoritesList from '@/components/FavoritesList';

const initialCurrencies = [
  { code: 'USD', name: 'Amerikan Doları', rate: 0, change: 0, icon: DollarSign, history: [] },
  { code: 'EUR', name: 'Euro', rate: 0, change: 0, icon: Euro, history: [] },
  { code: 'GBP', name: 'İngiliz Sterlini', rate: 0, change: 0, icon: PoundSterling, history: [] },
  { code: 'JPY', name: 'Japon Yeni', rate: 0, change: 0, icon: DollarSign, history: [] },
  { code: 'CHF', name: 'İsviçre Frangı', rate: 0, change: 0, icon: DollarSign, history: [] }
];

function App() {
  const [currencies, setCurrencies] = useState(initialCurrencies);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites = localStorage.getItem('favoriteCurrencies');
      return savedFavorites ? JSON.parse(savedFavorites) : ['USD', 'EUR'];
    } catch (error) {
      console.error("Favoriler yüklenemedi:", error);
      return ['USD', 'EUR'];
    }
  });

  const fetchExchangeRates = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const baseRates = {
      USD: 32.50,
      EUR: 35.20,
      GBP: 41.80,
      JPY: 0.22,
      CHF: 36.90
    };
    
    setCurrencies(prev => prev.map(currency => {
      const baseRate = baseRates[currency.code];
      const randomChange = (Math.random() - 0.5) * 0.5;
      const newRate = baseRate + randomChange;
      const change = currency.rate ? ((newRate - currency.rate) / currency.rate) * 100 : 0;
      
      const newHistory = [
        ...currency.history.slice(-6), 
        { time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }), value: newRate }
      ];

      return { ...currency, rate: newRate, change: change, history: newHistory };
    }));
    
    setLastUpdate(new Date());
    setIsLoading(false);
    
    toast({
      title: "Kurlar Güncellendi! 📈",
      description: "Döviz kurları başarıyla yenilendi.",
    });
  };

  useEffect(() => {
    fetchExchangeRates();
    const interval = setInterval(fetchExchangeRates, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('favoriteCurrencies', JSON.stringify(favorites));
    } catch (error) {
      console.error("Favoriler kaydedilemedi:", error);
    }
  }, [favorites]);

  const toggleFavorite = (code) => {
    setFavorites(prev => 
      prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code]
    );
  };

  const favoriteCurrencies = useMemo(() => 
    currencies.filter(c => favorites.includes(c.code)), 
    [currencies, favorites]
  );
  
  const allCurrencies = useMemo(() => currencies, [currencies]);

  const formatTime = (date) => {
    return date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <>
      <Helmet>
        <title>Canlı Döviz Kurları - Anlık Takip, Çevirici ve Grafikler</title>
        <meta name="description" content="USD, EUR, GBP, JPY ve CHF döviz kurlarını canlı takip edin. Anlık döviz çevirici, favori listesi ve geçmiş veri grafikleri." />
        <meta property="og:title" content="Canlı Döviz Kurları - Gelişmiş Takip" />
        <meta property="og:description" content="Anlık döviz kurları, çevirici, favoriler ve grafiklerle piyasanın nabzını tutun." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col xl:flex-row p-4 md:p-8">
        <div className="hidden xl:flex flex-col items-center justify-center w-full xl:w-[100px] p-4 bg-gradient-to-br from-slate-800 to-blue-900 rounded-xl shadow-lg text-center text-blue-200 text-sm mb-4 xl:mb-0 xl:mr-8">
          <p className="rotate-90 whitespace-nowrap">Reklam Alanı</p>
        </div>

        <div className="flex-grow max-w-full xl:max-w-screen-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 gradient-text floating-animation">Gelişmiş Döviz Panosu</h1>
            <p className="text-xl text-blue-200 mb-8">Piyasanın nabzını tutun: Anlık kurlar, çevirici ve grafikler bir arada</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Button onClick={fetchExchangeRates} disabled={isLoading} className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105">
                <RefreshCw className={`w-5 h-5 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Güncelleniyor...' : 'Kurları Yenile'}
              </Button>
              <div className="text-sm text-blue-300">Son güncelleme: {formatTime(lastUpdate)}</div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <AllCurrenciesList 
              currencies={allCurrencies} 
              favorites={favorites} 
              onToggleFavorite={toggleFavorite} 
              isLoading={isLoading} 
            />
            
            <div className="lg:col-span-4">
              <CurrencyConverter currencies={currencies} />
            </div>

            <FavoritesList 
              currencies={favoriteCurrencies} 
              favorites={favorites} 
              onToggleFavorite={toggleFavorite} 
              isLoading={isLoading} 
            />
          </div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }} className="mt-12 text-center">
            <div className="currency-card rounded-2xl p-6 max-w-md mx-auto">
              <h3 className="text-lg font-semibold text-white mb-2">Piyasa Durumu</h3>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full pulse-animation"></div>
                <span className="text-green-400 font-medium">Piyasa Açık</span>
              </div>
              <p className="text-sm text-blue-200 mt-2">Kurlar otomatik olarak 30 saniyede bir güncellenir</p>
            </div>
          </motion.div>

          <div className="fixed top-20 left-10 w-20 h-20 bg-blue-500 rounded-full opacity-10 blur-xl floating-animation"></div>
          <div className="fixed bottom-20 right-10 w-32 h-32 bg-purple-500 rounded-full opacity-10 blur-xl floating-animation" style={{ animationDelay: '2s' }}></div>
          <div className="fixed top-1/2 left-1/4 w-16 h-16 bg-pink-500 rounded-full opacity-10 blur-xl floating-animation" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="hidden xl:flex flex-col items-center justify-center w-full xl:w-[100px] p-4 bg-gradient-to-br from-slate-800 to-blue-900 rounded-xl shadow-lg text-center text-blue-200 text-sm mt-4 xl:mt-0 xl:ml-8">
          <p className="rotate-90 whitespace-nowrap">Reklam Alanı</p>
        </div>
        
        <Toaster />
      </div>
    </>
  );
}

export default App;