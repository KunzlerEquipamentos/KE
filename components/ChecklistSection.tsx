
import React from 'react';
import { Appraisal } from '../types';
import { CHECKLIST_SCHEME } from '../constants';

interface Props {
  data: Partial<Appraisal>;
  update: React.Dispatch<React.SetStateAction<Partial<Appraisal>>>;
}

const ChecklistSection: React.FC<Props> = ({ data, update }) => {
  const handleSelect = (itemId: string, state: string, factor: number) => {
    update(prev => ({
      ...prev,
      components: {
        ...prev.components,
        [itemId]: { state, factor }
      }
    }));
  };

  return (
    <div className="space-y-10 animate-in slide-in-from-right duration-300">
      {Object.entries(CHECKLIST_SCHEME).map(([key, section]) => (
        <div key={key} className="space-y-6">
          <h3 className="text-[11px] font-black text-black uppercase tracking-[0.3em] flex items-center gap-3">
            <span className="w-8 h-[2px] bg-[#c5a059]"></span>
            {section.title}
          </h3>
          <div className="space-y-8">
            {section.items.map((item: any) => (
              <div key={item.id} className="space-y-3">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{item.label}</label>
                <div className="flex flex-wrap gap-2">
                  {(item.options || (section as any).options).map((opt: any) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => handleSelect(item.id, opt.label, opt.factor)}
                      className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-tighter border transition-all ${
                        data.components?.[item.id]?.state === opt.label
                          ? 'bg-[#c5a059] text-black border-[#c5a059] shadow-[0_5px_15px_rgba(197,160,89,0.3)] scale-105'
                          : 'bg-white text-gray-500 border-gray-100 hover:border-gray-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChecklistSection;
