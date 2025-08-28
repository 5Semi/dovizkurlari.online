import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
const SwapIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16.44 3.10156L19.33 6.00156L16.44 8.89156" stroke="#f472b6" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4.67004 6.00156H19.19" stroke="#f472b6" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7.56006 20.8984L4.67006 17.9984L7.56006 15.1084" stroke="#60a5fa" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M19.33 17.9984H4.81006" stroke="#60a5fa" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
const CurrencyConverter = ({
  currencies
}) => {
  const [amount, setAmount] = useState('100');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('TRY');
  const [rotated, setRotated] = useState(false);
  const currencyOptions = useMemo(() => {
    return [{
      code: 'TRY',
      name: 'Türk Lirası',
      rate: 1
    }, ...currencies];
  }, [currencies]);
  const getRate = code => {
    const currency = currencyOptions.find(c => c.code === code);
    return currency ? currency.rate : 0;
  };
  const convertedAmount = useMemo(() => {
    const fromRate = getRate(fromCurrency);
    const toRate = getRate(toCurrency);
    if (!fromRate || !toRate || !amount) return '0.00';
    const amountInTry = parseFloat(amount) * fromRate;
    const result = amountInTry / toRate;
    return result.toFixed(2);
  }, [amount, fromCurrency, toCurrency, currencies]);
  const handleSwap = () => {
    setRotated(!rotated);
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };
  const handleAmountChange = e => {
    const value = e.target.value;
    if (/^\d*\.?\d*$/.test(value)) {
      setAmount(value);
    }
  };
  return <motion.div initial={{
    opacity: 0,
    y: 50
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.8,
    delay: 0.3
  }} className="currency-card rounded-2xl p-6 h-full flex flex-col justify-center">
      <h3 className="text-2xl font-bold mb-6 text-center gradient-text">Döviz Çevirici</h3>
      <div className="space-y-4">
        <div className="relative">
          <label htmlFor="amount" className="block text-sm font-medium text-blue-200 mb-1">Miktar</label>
          <input id="amount" type="text" value={amount} onChange={handleAmountChange} className="w-full bg-slate-800/60 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition" placeholder="0.00" />
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="w-full">
            <label htmlFor="from" className="block text-sm font-medium text-blue-200 mb-1">Döviz</label>
            <select id="from" value={fromCurrency} onChange={e => setFromCurrency(e.target.value)} className="w-full bg-slate-800/60 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition appearance-none">
              {currencyOptions.map(c => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
          </div>
          
          <Button onClick={handleSwap} size="icon" variant="ghost" className="self-end mt-1 p-2 rounded-full hover:bg-slate-700/50">
            <motion.div animate={{
            rotate: rotated ? 180 : 0
          }} transition={{
            duration: 0.5
          }}>
              <SwapIcon />
            </motion.div>
          </Button>
          
          <div className="w-full">
            <label htmlFor="to" className="block text-sm font-medium text-blue-200 mb-1">Hedef Döviz</label>
            <select id="to" value={toCurrency} onChange={e => setToCurrency(e.target.value)} className="w-full bg-slate-800/60 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition appearance-none">
              {currencyOptions.map(c => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
          </div>
        </div>

        <div className="pt-4 text-center">
          <p className="text-lg text-blue-200">Sonuç</p>
          <p className="text-3xl font-bold gradient-text">{convertedAmount}</p>
          <p className="text-xs text-blue-300 mt-1">{`1 ${fromCurrency} = ${(getRate(fromCurrency) / getRate(toCurrency)).toFixed(4)} ${toCurrency}`}</p>
        </div>
      </div>
    </motion.div>;
};
export default CurrencyConverter;