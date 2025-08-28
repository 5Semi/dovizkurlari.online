import React from 'react';
import { motion } from 'framer-motion';
import CurrencyCard from '@/components/CurrencyCard';
import { Star } from 'lucide-react';

const FavoritesList = ({ currencies, favorites, onToggleFavorite, isLoading }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="lg:col-span-4 currency-card p-6 rounded-2xl"
    >
      <h3 className="text-2xl font-bold mb-6 text-center gradient-text flex items-center justify-center gap-2">
        <Star className="text-yellow-400" />
        Favoriler
      </h3>
      <div className="space-y-4 max-h-[60vh] overflow-y-auto custom-scrollbar pr-2">
        {currencies.length > 0 ? (
          currencies.map((currency, index) => (
            <CurrencyCard 
              key={currency.code} 
              currency={currency} 
              index={index} 
              isLoading={isLoading} 
              isFavorite={true} 
              onToggleFavorite={onToggleFavorite} 
            />
          ))
        ) : (
          <div className="text-center text-blue-200 py-10">
            <p>Henüz favori eklenmemiş.</p>
            <p className="text-sm mt-2">Kurların yanındaki yıldız ikonuna tıklayarak favorilerinize ekleyebilirsiniz.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default FavoritesList;