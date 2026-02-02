
import React from 'react';

interface DashboardFrameProps {
  name: string;
  quote: string;
  pbiUrl: string;
}

const DashboardFrame: React.FC<DashboardFrameProps> = ({ name, quote, pbiUrl }) => {
  return (
    <div className="flex flex-col h-full animate-in fade-in duration-700">
      <div className="px-6 pt-10 pb-6 text-center sm:text-left">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Hola, {name}</h2>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <p className="text-slate-400 text-lg font-light italic leading-relaxed max-w-2xl">
            "{quote}"
          </p>
        </div>
      </div>

      <div className="flex-1 p-2 sm:p-6">
        <div className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl h-[600px] sm:h-[800px] relative">
          <iframe 
            title={`PBI ${name}`}
            src={pbiUrl}
            frameBorder="0" 
            allowFullScreen={true}
            className="absolute inset-0 w-full h-full"
          ></iframe>
        </div>
        <div className="mt-4 text-center sm:text-left text-slate-500 text-xs px-2">
          * Para una mejor experiencia en móvil, rota tu dispositivo o usa la vista vertical de Power BI.
        </div>
      </div>
    </div>
  );
};

export default DashboardFrame;
