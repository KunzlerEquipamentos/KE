
import { MachineBrand, MachineType, Region } from './types';

export const BRANDS: MachineBrand[] = [
  'Caterpillar', 'Komatsu', 'Case', 'John Deere', 'Volvo', 'Hyundai', 'JCB', 'New Holland'
];

export const TYPES: MachineType[] = [
  'Escavadeira Hidráulica', 'Retroescavadeira', 'Pá Carregadeira', 'Motoniveladora', 'Trator de Esteira', 'Caminhão Fora de Estrada'
];

export const REGIONS: Region[] = ['Sul', 'Sudeste', 'Centro-Oeste', 'Nordeste', 'Norte'];

export const REGION_FACTORS: Record<Region, number> = {
  'Sul': 1.00,
  'Sudeste': 1.05,
  'Centro-Oeste': 1.10,
  'Nordeste': 1.15,
  'Norte': 1.20,
};

// Simplified base price data from the prompt
// In a real app, this would be a large lookup object.
export const BASE_PRICES: Record<string, Record<number, number>> = {
  'Caterpillar-320D': { 2025: 815, 2024: 780, 2023: 720, 2022: 650, 2021: 590, 2020: 520, 2019: 470, 2018: 430, 2017: 390, 2016: 350, 2015: 320, 2014: 300, 2013: 280, 2012: 270, 2011: 240, 2010: 210 },
  'Caterpillar-336D': { 2025: 950, 2024: 890, 2023: 820, 2022: 750, 2021: 680, 2020: 600, 2019: 540, 2018: 490, 2017: 440, 2016: 400, 2015: 370, 2014: 340, 2013: 310, 2012: 290, 2011: 260, 2010: 230 },
  'Komatsu-PC210': { 2025: 800, 2024: 750, 2023: 680, 2022: 590, 2021: 530, 2020: 485, 2019: 440, 2018: 400, 2017: 360, 2016: 330, 2015: 300, 2014: 270, 2013: 250, 2012: 230, 2011: 210, 2010: 190 },
  'Case-580N': { 2025: 350, 2024: 330, 2023: 310, 2022: 290, 2021: 280, 2020: 260, 2019: 240, 2018: 220, 2017: 210, 2016: 200, 2015: 190, 2014: 180, 2013: 170, 2012: 160, 2011: 150, 2010: 140 },
  'John Deere-310L': { 2025: 360, 2024: 340, 2023: 320, 2022: 300, 2021: 280, 2020: 260, 2019: 240, 2018: 220, 2017: 200, 2016: 185, 2015: 170, 2014: 155, 2013: 140, 2012: 125, 2011: 110, 2010: 95 },
  'Volvo-EC210': { 2025: 780, 2024: 730, 2023: 680, 2022: 630, 2021: 580, 2020: 530, 2019: 480, 2018: 440, 2017: 400, 2016: 370, 2015: 340, 2014: 310, 2013: 280, 2012: 260, 2011: 240, 2010: 220 }
};

export const CHECKLIST_SCHEME = {
  trem_rolagem: {
    title: 'TREM DE ROLAGEM (Para Esteiras)',
    items: [
      { id: 'esteiras', label: 'Esteiras' },
      { id: 'motrizes', label: 'Motrizes' },
      { id: 'rodas_guia', label: 'Rodas Guia' },
      { id: 'roletes', label: 'Roletes' },
    ],
    options: [
      { label: '100%', factor: 1.00 },
      { label: '90%', factor: 0.98 },
      { label: '80%', factor: 0.95 },
      { label: '70%', factor: 0.92 },
      { label: '60%', factor: 0.88 },
      { label: '50%', factor: 0.85 },
      { label: 'Substituir', factor: 0.70 },
    ]
  },
  motor_sistemas: {
    title: 'MOTOR E SISTEMAS',
    items: [
      { id: 'motor', label: 'Motor', options: [
        { label: 'Em condições', factor: 1.00 },
        { label: 'Requer manutenção', factor: 0.85 },
        { label: 'Precisa reparos', factor: 0.60 },
        { label: 'Substituir', factor: 0.40 },
      ]},
      { id: 'bomba_hidraulica', label: 'Bomba Hidráulica', options: [
        { label: '100%', factor: 1.00 },
        { label: '90%', factor: 0.98 },
        { label: '80%', factor: 0.95 },
        { label: '70%', factor: 0.92 },
        { label: '60%', factor: 0.88 },
        { label: 'Substituir', factor: 0.65 },
      ]},
      { id: 'sistema_giro', label: 'Sistema de Giro', options: [
        { label: '100%', factor: 1.00 },
        { label: '90%', factor: 0.98 },
        { label: '80%', factor: 0.95 },
        { label: '70%', factor: 0.92 },
        { label: '60%', factor: 0.88 },
        { label: 'Substituir', factor: 0.65 },
      ]},
    ]
  },
  estrutura: {
    title: 'ESTRUTURA E IMPLEMENTOS',
    items: [
      { id: 'braco_lanca', label: 'Braço/Lança', options: [
        { label: '100%', factor: 1.00 },
        { label: '90%', factor: 0.98 },
        { label: '80%', factor: 0.95 },
        { label: '70%', factor: 0.92 },
        { label: '60%', factor: 0.88 },
        { label: 'Trinca/recuperado', factor: 0.75 },
      ]},
      { id: 'cacamba', label: 'Caçamba/Implemento', options: [
        { label: '100%', factor: 1.00 },
        { label: '90%', factor: 0.98 },
        { label: '80%', factor: 0.95 },
        { label: '70%', factor: 0.92 },
        { label: '60%', factor: 0.88 },
        { label: 'Desgastada', factor: 0.80 },
      ]},
      { id: 'cabine', label: 'Cabine', options: [
        { label: '100%', factor: 1.00 },
        { label: '90%', factor: 0.98 },
        { label: '80%', factor: 0.95 },
        { label: '70%', factor: 0.90 },
        { label: 'Danificada', factor: 0.70 },
      ]},
      { id: 'exterior', label: 'Exterior e Vidros', options: [
        { label: '100%', factor: 1.00 },
        { label: '90%', factor: 0.98 },
        { label: '80%', factor: 0.95 },
        { label: '70%', factor: 0.90 },
        { label: 'Risco/trinca', factor: 0.85 },
      ]},
    ]
  }
};

export const HOUR_FACTORS = [
  { dev: -2000, factor: 1.15 },
  { dev: -1500, factor: 1.12 },
  { dev: -1000, factor: 1.09 },
  { dev: -500, factor: 1.06 },
  { dev: 0, factor: 1.00 },
  { dev: 500, factor: 0.94 },
  { dev: 1000, factor: 0.88 },
  { dev: 1500, factor: 0.82 },
  { dev: 2000, factor: 0.76 },
  { dev: 3000, factor: 0.70 },
];
