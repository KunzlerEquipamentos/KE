
import React, { useRef } from 'react';
import { Appraisal } from '../types';
import { Camera, Image as ImageIcon, X } from 'lucide-react';

interface Props {
  data: Partial<Appraisal>;
  update: React.Dispatch<React.SetStateAction<Partial<Appraisal>>>;
}

const PhotoUpload: React.FC<Props> = ({ data, update }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const requiredPhotos = [
    'Frontal', 'Lateral Esquerda', 'Lateral Direita', 'Cabine', 'Horímetro'
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    // Fixed: Explicitly type 'file' as 'File' to resolve 'unknown' type error in readAsDataURL
    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        update(prev => ({
          ...prev,
          photos: [...(prev.photos || []), reader.result as string]
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removePhoto = (index: number) => {
    update(prev => ({
      ...prev,
      photos: prev.photos?.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-300">
      <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 flex items-center gap-3">
        <div className="bg-blue-600 text-white p-2 rounded-lg">
          <Camera size={20} />
        </div>
        <div>
          <h4 className="text-sm font-bold text-blue-900">Fotos Obrigatórias (5)</h4>
          <p className="text-xs text-blue-700">Tire fotos nítidas para o laudo técnico.</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-[10px] uppercase font-bold text-gray-400">
        {requiredPhotos.map(p => (
          <span key={p} className="px-2 py-1 bg-gray-100 rounded border border-gray-200">{p}</span>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {data.photos?.map((photo, idx) => (
          <div key={idx} className="relative aspect-square rounded-xl overflow-hidden shadow-sm border border-gray-200">
            <img src={photo} alt={`Foto ${idx}`} className="w-full h-full object-cover" />
            <button 
              onClick={() => removePhoto(idx)}
              className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full shadow-lg"
            >
              <X size={14} />
            </button>
          </div>
        ))}
        
        <button
          onClick={() => fileInputRef.current?.click()}
          className="aspect-square rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-blue-400 hover:text-blue-500 transition-all active:scale-95"
        >
          <ImageIcon size={32} strokeWidth={1.5} />
          <span className="text-xs font-bold">Adicionar Foto</span>
        </button>
      </div>

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        multiple 
        accept="image/*" 
        className="hidden" 
      />

      <div className="pt-4 border-t">
        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Observações Adicionais</label>
        <textarea 
          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none h-24"
          placeholder="Condições de venda, histórico de manutenção, pneus, etc..."
        />
      </div>
    </div>
  );
};

export default PhotoUpload;
