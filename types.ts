
export type MachineType = 
  | 'Escavadeira Hidráulica' 
  | 'Retroescavadeira' 
  | 'Pá Carregadeira' 
  | 'Motoniveladora' 
  | 'Trator de Esteira' 
  | 'Caminhão Fora de Estrada';

export type MachineBrand = 
  | 'Caterpillar' 
  | 'Komatsu' 
  | 'Case' 
  | 'John Deere' 
  | 'Volvo' 
  | 'Hyundai' 
  | 'JCB' 
  | 'New Holland';

export type Region = 'Sul' | 'Sudeste' | 'Centro-Oeste' | 'Nordeste' | 'Norte';

export interface ComponentState {
  label: string;
  value: string;
  factor: number;
}

export interface Appraisal {
  id: string;
  date: string;
  evaluator: string;
  clientName: string;
  clientPhone: string;
  
  // Machine Data
  brand: MachineBrand;
  model: string;
  type: MachineType;
  year: number;
  serialNumber: string;
  hours: number;
  location: string;
  region: Region;
  
  // Checklist
  components: {
    [key: string]: {
      state: string;
      factor: number;
    };
  };
  
  // Photos & Docs
  photos: string[]; // base64 strings
  documents: string[];
  
  // Signatures
  evaluatorSignature: string; // base64
  clientSignature: string; // base64
  
  // Valuation
  basePrice: number;
  calculatedValue: number;
  suggestedRange: [number, number];
  ownerValue?: number;
}
