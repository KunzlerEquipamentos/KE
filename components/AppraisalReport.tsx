
import React from 'react';
import { Appraisal } from '../types';
import { calculateAppraisalValue } from '../utils/calculations';
import { CheckCircle2, AlertTriangle, Printer, ShieldCheck } from 'lucide-react';

interface Props {
  data: Partial<Appraisal>;
  onSave: (appraisal: Appraisal) => void;
}

const AppraisalReport: React.FC<Props> = ({ data, onSave }) => {
  const result = calculateAppraisalValue(data);

  const formatBRL = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  const handleFinalize = () => {
    const finalData: Appraisal = {
      id: Math.random().toString(36).substr(2, 9),
      brand: data.brand || 'Caterpillar',
      model: data.model || 'Desconhecido',
      type: data.type || 'Escavadeira Hidráulica',
      year: data.year || 2020,
      serialNumber: data.serialNumber || 'N/A',
      hours: data.hours || 0,
      location: data.location || 'N/A',
      region: data.region || 'Sul',
      evaluator: data.evaluator || 'Avaliador',
      clientName: data.clientName || 'Cliente',
      clientPhone: data.clientPhone || '',
      date: new Date().toISOString().split('T')[0],
      components: data.components || {},
      photos: data.photos || [],
      documents: data.documents || [],
      evaluatorSignature: '',
      clientSignature: '',
      basePrice: result.basePrice,
      calculatedValue: result.finalValue,
      suggestedRange: [result.suggestedRange?.[0] || 0, result.suggestedRange?.[1] || 0],
    };
    onSave(finalData);
  };

  return (
    <div className="space-y-8 animate-in zoom-in duration-500">
      <div className="text-center p-10 bg-black text-white rounded-[2.5rem] shadow-2xl relative border border-[#c5a059]/30">
        <div className="absolute top-4 left-1/2 -translate-x-1/2">
            <ShieldCheck className="text-[#c5a059]" size={32} />
        </div>
        <h3 className="text-[10px] font-black text-[#c5a059] uppercase tracking-[0.4em] mb-4 mt-6">Valor de Avaliação</h3>
        <div className="text-4xl font-black mb-4 tracking-tighter">
          {formatBRL(result.finalValue)}
        </div>
        <div className="inline-flex flex-col gap-1 items-center px-6 py-3 bg-[#1a1a1a] rounded-2xl border border-[#c5a059]/20">
          <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Margem Técnica</span>
          <span className="text-xs font-black text-[#c5a059]">
             {formatBRL(result.suggestedRange?.[0] || 0)} — {formatBRL(result.suggestedRange?.[1] || 0)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
          <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b pb-3 border-gray-50">Depreciação Aplicada</h4>
          <div className="flex justify-between text-sm items-center">
            <span className="text-gray-500 font-medium">Tabela Base</span>
            <span className="font-black text-black">{formatBRL(result.basePrice)}</span>
          </div>
          <div className="flex justify-between text-sm items-center">
            <span className="text-gray-500 font-medium">Fator de Uso</span>
            <span className={`font-black ${result.combinedFactor > 1 ? 'text-green-600' : 'text-black'}`}>
              x{(result.combinedFactor / (data.region === 'Sul' ? 1 : 1.05)).toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-sm items-center">
            <span className="text-gray-500 font-medium">Fator Regional</span>
            <span className="font-black text-[#c5a059]">+{((result.combinedFactor - 1) * 100).toFixed(0)}%</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
          <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b pb-3 border-gray-50">Métricas do Laudo</h4>
          <div className="flex justify-between text-sm items-center">
            <span className="text-gray-500 font-medium">Score de Conservação</span>
            <span className="font-black text-black">{(result.combinedFactor * 100).toFixed(0)}/100</span>
          </div>
          <div className="flex justify-between text-sm items-center">
            <span className="text-gray-500 font-medium">Evidências (Fotos)</span>
            <span className="font-black text-black">{(data.photos || []).length} capturas</span>
          </div>
        </div>
      </div>

      <div className="bg-orange-50/50 border border-orange-100 p-5 rounded-3xl flex items-start gap-4">
        <AlertTriangle className="text-orange-500 shrink-0" size={24} />
        <p className="text-[11px] text-orange-900 font-medium leading-relaxed uppercase tracking-tight">
          Aviso: Laudo técnico restrito para fins de avaliação de mercado. A Kunzler Equipamentos não se responsabiliza por flutuações externas à data de emissão.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <button 
          onClick={handleFinalize}
          className="flex-1 bg-black text-[#c5a059] py-5 rounded-[1.5rem] font-black uppercase tracking-[0.2em] shadow-2xl hover:bg-gray-900 transition-all flex items-center justify-center gap-3 active:scale-95 border border-[#c5a059]/30"
        >
          <CheckCircle2 size={24} /> Finalizar Laudo
        </button>
        <button className="bg-white hover:bg-gray-100 text-gray-900 p-5 rounded-2xl border border-gray-200 transition-colors">
          <Printer size={24} />
        </button>
      </div>
    </div>
  );
};

export default AppraisalReport;
