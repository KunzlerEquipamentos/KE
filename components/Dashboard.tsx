
import React from 'react';
import { Appraisal } from '../types';
import { 
  TrendingUp, 
  BarChart3, 
  MapPin, 
  Clock, 
  Plus,
  ArrowUpRight,
  ShieldCheck
} from 'lucide-react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Props {
  appraisals: Appraisal[];
  onNew: () => void;
}

const Dashboard: React.FC<Props> = ({ appraisals, onNew }) => {
  const totalValue = appraisals.reduce((acc, curr) => acc + curr.calculatedValue, 0);
  
  const brandDataMap = appraisals.reduce((acc: any, curr) => {
    acc[curr.brand] = (acc[curr.brand] || 0) + 1;
    return acc;
  }, {});
  
  const chartData = Object.entries(brandDataMap).map(([name, value]) => ({ name, value }));
  const GOLD_PALETTE = ['#c5a059', '#b08d4a', '#a6803b', '#8e6e3d', '#73582e'];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-700">
      {/* Hero Card - Kunzler Style */}
      <div className="bg-black p-8 rounded-[2rem] text-white shadow-2xl relative overflow-hidden border border-[#c5a059]/20">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="text-[#c5a059]" size={20} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#c5a059]">Certificação Kunzler</span>
          </div>
          <h2 className="text-3xl font-black mb-2 tracking-tighter">Avaliação de <br/>Alta Precisão</h2>
          <p className="text-gray-400 text-sm mb-8 max-w-[220px] font-medium leading-relaxed">Referência em precificação de máquinas pesadas.</p>
          <button 
            onClick={onNew}
            className="bg-[#c5a059] text-black font-black px-8 py-4 rounded-2xl shadow-[0_10px_30px_rgba(197,160,89,0.3)] flex items-center gap-3 hover:scale-105 transition-transform active:scale-95"
          >
            <Plus size={20} strokeWidth={3} /> INICIAR NOVA
          </button>
        </div>
        <div className="absolute -right-10 -bottom-10 opacity-10 transform rotate-12">
          <TrendingUp size={240} strokeWidth={0.5} className="text-[#c5a059]" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between">
          <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-[#c5a059] mb-3">
            <BarChart3 size={20} />
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Volume Avaliado</p>
            <div className="text-xl font-black text-black">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', notation: 'compact' }).format(totalValue)}
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between">
          <div className="w-10 h-10 bg-[#c5a059] rounded-xl flex items-center justify-center text-black mb-3">
            <TrendingUp size={20} />
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Laudos Gerados</p>
            <div className="text-xl font-black text-black">
              {appraisals.length} <span className="text-xs text-gray-400 font-bold tracking-normal">Unid.</span>
            </div>
          </div>
        </div>
      </div>

      {appraisals.length > 0 && (
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
          <h3 className="text-xs font-black text-black mb-8 uppercase tracking-[0.2em] flex items-center gap-3">
            <span className="w-2 h-2 bg-[#c5a059] rounded-full"></span>
            Performance por Marca
          </h3>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" hide />
                <Tooltip 
                  cursor={{fill: '#fcfcfc'}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', fontWeight: 'bold'}}
                />
                <Bar dataKey="value" radius={[8, 8, 8, 8]} barSize={35}>
                  {chartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={GOLD_PALETTE[index % GOLD_PALETTE.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-4 mt-6 justify-center">
             {chartData.map((entry, index) => (
               <div key={entry.name} className="flex items-center gap-1.5">
                 <div className="w-2 h-2 rounded-full" style={{backgroundColor: GOLD_PALETTE[index % GOLD_PALETTE.length]}}></div>
                 <span className="text-[9px] font-black text-gray-400 uppercase tracking-tighter">{entry.name}</span>
               </div>
             ))}
          </div>
        </div>
      )}

      {/* Recentes com bordas em Ouro */}
      <div className="space-y-4">
        <h3 className="text-xs font-black text-gray-900 uppercase tracking-[0.2em] flex justify-between items-center px-2">
          Laudos Recentes
          <span className="text-[10px] text-[#c5a059] lowercase">ver todos</span>
        </h3>
        {appraisals.slice(0, 3).map((item) => (
          <div key={item.id} className="bg-white p-5 rounded-3xl border border-gray-50 shadow-sm flex items-center gap-4 hover:border-[#c5a059]/30 transition-all active:scale-[0.98]">
            <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center text-[#c5a059] shadow-inner">
              <ShieldCheck size={28} strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <h4 className="font-black text-black text-sm uppercase tracking-tight">{item.brand} {item.model}</h4>
              <div className="flex items-center gap-3 mt-1">
                <span className="flex items-center gap-1 text-[9px] font-bold text-gray-400 uppercase">
                  <Clock size={10} className="text-[#c5a059]" /> {new Date(item.date).toLocaleDateString()}
                </span>
                <span className="flex items-center gap-1 text-[9px] font-bold text-gray-400 uppercase">
                  <MapPin size={10} className="text-[#c5a059]" /> {item.region}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-black text-black">
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', notation: 'compact' }).format(item.calculatedValue)}
              </p>
              <ArrowUpRight size={14} className="text-[#c5a059] ml-auto mt-1" />
            </div>
          </div>
        ))}
        {appraisals.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200 text-gray-400 font-bold text-xs uppercase tracking-widest">
            Aguardando primeira avaliação...
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
