import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Star, BarChart2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const formatRate = (rate) => rate.toFixed(4);
const formatChange = (change) => change.toFixed(2);

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800/80 p-2 border border-slate-700 rounded-md shadow-lg">
        <p className="label text-sm text-blue-200">{`${label}`}</p>
        <p className="intro text-white font-bold">{`₺${payload[0].value.toFixed(4)}`}</p>
      </div>
    );
  }
  return null;
};

const CurrencyCard = ({ currency, index, isLoading, isFavorite, onToggleFavorite, small = false }) => {
  const [open, setOpen] = useState(false);
  const IconComponent = currency.icon;
  const isPositive = currency.change >= 0;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-slate-900/50 rounded-xl p-3 transition-all duration-300 hover:bg-slate-800/70 relative flex items-center justify-between"
      >
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
            <IconComponent className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-md font-bold text-white">{currency.code}</h3>
            <p className="text-xs text-blue-200 truncate max-w-[100px]">{currency.name}</p>
          </div>
        </div>

        <div className="text-right">
          <div className="text-md font-bold text-white">₺{formatRate(currency.rate)}</div>
          {currency.rate > 0 && (
            <div className={`flex items-center justify-end space-x-1 text-xs font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
              {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              <span>{isPositive ? '+' : ''}{formatChange(currency.change)}%</span>
            </div>
          )}
        </div>
        
        <div className="absolute top-1 right-1 flex items-center opacity-0 hover:opacity-100 transition-opacity duration-300 bg-slate-900/50 rounded-full">
            <DialogTrigger asChild>
              <button onClick={(e) => { e.stopPropagation(); setOpen(true); }} className="p-1 text-blue-300 hover:text-white transition-colors">
                <BarChart2 className="w-4 h-4" />
              </button>
            </DialogTrigger>
            <button onClick={() => onToggleFavorite(currency.code)} className="p-1">
              <Star className={`w-4 h-4 transition-all duration-300 ${isFavorite ? 'text-yellow-400 fill-current' : 'text-blue-300 hover:text-yellow-400'}`} />
            </button>
        </div>


        {isLoading && (
          <div className="absolute inset-0 bg-black bg-opacity-20 rounded-xl flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </motion.div>
      <DialogContent className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 border-slate-700 text-white">
        <DialogHeader>
          <DialogTitle className="gradient-text text-2xl">{currency.name} ({currency.code}) Değişim Grafiği</DialogTitle>
          <DialogDescription className="text-blue-200">Son 7 güncellemenin kur değişimi.</DialogDescription>
        </DialogHeader>
        <div className="h-64 mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={currency.history} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#a78bfa" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="time" stroke="#a78bfa" fontSize={12} />
              <YAxis domain={['dataMin - 0.05', 'dataMax + 0.05']} stroke="#60a5fa" fontSize={12} tickFormatter={(value) => `₺${value.toFixed(2)}`} />
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="value" stroke="#a78bfa" fillOpacity={1} fill="url(#colorValue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CurrencyCard;