
import React, { useState, useEffect } from 'react';
import { Appraisal } from './types';
import { 
  ClipboardCheck, 
  History, 
  LayoutDashboard, 
  PlusCircle, 
  ChevronRight, 
  ChevronLeft, 
  FileText,
  Search
} from 'lucide-react';

// Components
import MachineForm from './components/MachineForm';
import ChecklistSection from './components/ChecklistSection';
import PhotoUpload from './components/PhotoUpload';
import AppraisalReport from './components/AppraisalReport';
import Dashboard from './components/Dashboard';

type Tab = 'dashboard' | 'new_appraisal' | 'history';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [appraisals, setAppraisals] = useState<Appraisal[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<Appraisal>>({
    evaluator: 'Avaliador Kunzler',
    date: new Date().toISOString().split('T')[0],
    components: {},
    photos: []
  });

  useEffect(() => {
    const saved = localStorage.getItem('kunzler_appraisals');
    if (saved) setAppraisals(JSON.parse(saved));
  }, []);

  const saveAppraisal = (data: Appraisal) => {
    const updated = [data, ...appraisals];
    setAppraisals(updated);
    localStorage.setItem('kunzler_appraisals', JSON.stringify(updated));
    setActiveTab('dashboard');
    setFormData({
      evaluator: 'Avaliador Kunzler',
      date: new Date().toISOString().split('T')[0],
      components: {},
      photos: []
    });
    setCurrentStep(0);
  };

  const steps = [
    { title: 'Dados', component: <MachineForm data={formData} update={setFormData} /> },
    { title: 'Checklist', component: <ChecklistSection data={formData} update={setFormData} /> },
    { title: 'Fotos', component: <PhotoUpload data={formData} update={setFormData} /> },
    { title: 'Resultado', component: <AppraisalReport data={formData} onSave={saveAppraisal} /> },
  ];

  return (
    <div className="min-h-screen bg-[#fcfcfc] pb-24">
      {/* Header Estilizado Kunzler */}
      <header className="bg-black text-white p-5 shadow-2xl sticky top-0 z-50 border-b border-[#c5a059]/30">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-tr from-[#c5a059] to-[#8e6e3d] rounded-lg flex items-center justify-center font-black text-black text-xl shadow-lg">
              KE
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tighter leading-none">KUNZLER</h1>
              <span className="text-[10px] text-[#c5a059] font-bold uppercase tracking-[0.2em]">Equipamentos</span>
            </div>
          </div>
          <button 
            onClick={() => { setActiveTab('new_appraisal'); setCurrentStep(0); }}
            className="bg-[#c5a059] hover:bg-[#b08d4a] text-black p-2.5 rounded-xl transition-all shadow-lg active:scale-95"
          >
            <PlusCircle size={24} strokeWidth={2.5} />
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 md:p-6">
        {activeTab === 'dashboard' && (
          <Dashboard appraisals={appraisals} onNew={() => { setActiveTab('new_appraisal'); setCurrentStep(0); }} />
        )}

        {activeTab === 'new_appraisal' && (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Progress bar em Ouro */}
            <div className="bg-gray-50 px-6 py-4 border-b flex justify-between">
              {steps.map((s, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1.5 flex-1">
                  <div className={`h-1.5 w-full rounded-full transition-all duration-500 ${
                    idx <= currentStep ? 'bg-[#c5a059]' : 'bg-gray-200'
                  }`} />
                  <span className={`text-[9px] font-bold uppercase tracking-wider ${
                    idx === currentStep ? 'text-[#c5a059]' : 'text-gray-400'
                  }`}>
                    {s.title}
                  </span>
                </div>
              ))}
            </div>

            <div className="p-6 min-h-[450px]">
              {steps[currentStep].component}
            </div>

            <div className="p-6 bg-gray-50 flex justify-between">
              <button
                disabled={currentStep === 0}
                onClick={() => setCurrentStep(prev => prev - 1)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold transition-colors ${
                  currentStep === 0 ? 'text-gray-300' : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                <ChevronLeft size={20} /> Voltar
              </button>
              
              {currentStep < steps.length - 1 && (
                <button
                  onClick={() => setCurrentStep(prev => prev + 1)}
                  className="flex items-center gap-2 bg-black text-[#c5a059] px-8 py-3 rounded-xl font-black shadow-xl hover:bg-gray-900 transition-all active:scale-95 border border-[#c5a059]/20"
                >
                  PRÓXIMO <ChevronRight size={20} />
                </button>
              )}
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-xl font-black text-gray-900 flex items-center gap-3">
              <History className="text-[#c5a059]" /> Histórico de Laudos
            </h2>
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Pesquisar por marca, modelo ou cliente..."
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl shadow-sm focus:ring-2 focus:ring-[#c5a059] outline-none text-sm"
              />
            </div>
            
            <div className="grid gap-3">
              {appraisals.map((item) => (
                <div key={item.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-50 flex items-center justify-between hover:shadow-md transition-all group border-l-4 border-l-[#c5a059]">
                  <div className="flex items-center gap-4">
                    <div className="bg-black p-3 rounded-xl text-[#c5a059]">
                      <FileText size={22} />
                    </div>
                    <div>
                      <h3 className="font-black text-gray-900 uppercase text-sm">{item.brand} {item.model}</h3>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{item.clientName} • {new Date(item.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-black">
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.calculatedValue)}
                    </p>
                    <ChevronRight size={18} className="text-gray-300 group-hover:text-[#c5a059] inline-block mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <nav className="fixed bottom-4 left-4 right-4 bg-black rounded-2xl border border-white/10 flex justify-around p-2 shadow-2xl z-50">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex-1 flex flex-col items-center gap-1 p-2 transition-all ${activeTab === 'dashboard' ? 'text-[#c5a059] scale-110' : 'text-gray-500 hover:text-gray-300'}`}
        >
          <LayoutDashboard size={22} />
          <span className="text-[9px] font-black uppercase tracking-widest">Dashboard</span>
        </button>
        <button 
          onClick={() => setActiveTab('history')}
          className={`flex-1 flex flex-col items-center gap-1 p-2 transition-all ${activeTab === 'history' ? 'text-[#c5a059] scale-110' : 'text-gray-500 hover:text-gray-300'}`}
        >
          <History size={22} />
          <span className="text-[9px] font-black uppercase tracking-widest">Laudos</span>
        </button>
        <button 
          onClick={() => { setActiveTab('new_appraisal'); setCurrentStep(0); }}
          className={`flex-1 flex flex-col items-center gap-1 p-2 transition-all ${activeTab === 'new_appraisal' ? 'text-[#c5a059] scale-110' : 'text-gray-500 hover:text-gray-300'}`}
        >
          <ClipboardCheck size={22} />
          <span className="text-[9px] font-black uppercase tracking-widest">Avaliar</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
