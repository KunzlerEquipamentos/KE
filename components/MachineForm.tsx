
import React from 'react';
import { Appraisal, MachineBrand, MachineType, Region } from '../types';
import { BRANDS, TYPES, REGIONS } from '../constants';

interface Props {
  data: Partial<Appraisal>;
  update: React.Dispatch<React.SetStateAction<Partial<Appraisal>>>;
}

const MachineForm: React.FC<Props> = ({ data, update }) => {
  const years = Array.from({ length: new Date().getFullYear() - 1980 + 2 }, (_, i) => 1980 + i).reverse();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    update(prev => ({ ...prev, [name]: name === 'hours' || name === 'year' ? Number(value) : value }));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Cliente (Nome)</label>
          <input 
            type="text" name="clientName" value={data.clientName || ''} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Ex: João Silva"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Telefone</label>
          <input 
            type="text" name="clientPhone" value={data.clientPhone || ''} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="(00) 00000-0000"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Marca</label>
          <select 
            name="brand" value={data.brand || ''} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Selecione...</option>
            {BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Modelo</label>
          <input 
            type="text" name="model" value={data.model || ''} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Ex: 320D"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Tipo</label>
          <select 
            name="type" value={data.type || ''} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Selecione...</option>
            {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Ano</label>
          <select 
            name="year" value={data.year || ''} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Selecione...</option>
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Horímetro Atual</label>
          <input 
            type="number" name="hours" value={data.hours || ''} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="0"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Nº de Série</label>
          <input 
            type="text" name="serialNumber" value={data.serialNumber || ''} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Chassi"
          />
        </div>
        <div className="col-span-1 md:col-span-1">
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Região</label>
          <select 
            name="region" value={data.region || ''} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Selecione...</option>
            {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Cidade/UF</label>
          <input 
            type="text" name="location" value={data.location || ''} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Ex: Porto Alegre/RS"
          />
        </div>
      </div>
    </div>
  );
};

export default MachineForm;
