import React from 'react';
import { GeneratedName } from '../types';

interface NameCardProps {
  nameData: GeneratedName;
  index: number;
}

const NameCard: React.FC<NameCardProps> = ({ nameData, index }) => {
  return (
    <div className="group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <span className="text-6xl font-bold text-slate-200">#{index + 1}</span>
      </div>
      
      <div className="relative z-10">
        <div className="flex items-baseline gap-2 mb-3">
          <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-500">
            {nameData.nickname}
          </h3>
        </div>

        <div className="space-y-3">
          <div className="bg-primary-50 rounded-lg p-3">
            <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider block mb-1">ความหมาย</span>
            <p className="text-slate-700">{nameData.meaning}</p>
          </div>

          <div className="flex gap-4 text-sm">
             <div className="flex-1">
                <span className="text-xs font-semibold text-slate-400 block mb-1">ที่มา</span>
                <p className="text-slate-600">{nameData.origin}</p>
             </div>
             <div className="flex-1">
                <span className="text-xs font-semibold text-slate-400 block mb-1">มงคลด้าน</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  {nameData.luckFactor}
                </span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NameCard;