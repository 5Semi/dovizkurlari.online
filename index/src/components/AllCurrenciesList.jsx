import React from 'react';
import { motion } from 'framer-motion';
import CurrencyCard from '@/components/CurrencyCard';

const AllCurrenciesList = ({ currencies, favorites, onToggleFavorite, isLoading }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="lg:col-span-4 currency-card p-6 rounded-2xl dollar-bg"
    >
      <h3 className="text-2xl font-bold mb-6 text-center gradient-text">Tüm Kurlar</h3>
      <div className="space-y-4 max-h-[60vh] overflow-y-auto custom-scrollbar pr-2">
        {currencies.map((currency, index) => (
          <CurrencyCard 
            key={currency.code} 
            currency={currency} 
            index={index} 
            isLoading={isLoading} 
            isFavorite={favorites.includes(currency.code)} 
            onToggleFavorite={onToggleFavorite} 
          />
        ))}
      </div>
    </motion.div>
  );
};

export default AllCurrenciesList;