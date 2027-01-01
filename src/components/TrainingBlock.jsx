import React from 'react';
import { Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const TrainingBlock = ({ block }) => {
  const { t } = useLanguage();
  return (
    <div className="bg-gradient-to-r from-sky-50 to-blue-50 rounded-2xl p-4 border border-sky-200 hover:border-sky-300 transition-all duration-200">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h4 className="text-lg font-semibold text-gray-800">{t(block.name)}</h4>
        <div className="flex flex-shrink-0 items-center gap-1.5 whitespace-nowrap text-sky-600 bg-white px-3 py-1 rounded-lg">
          <Clock size={16} />
          <span className="text-sm font-medium">{t(block.time)}</span>
        </div>
      </div>
      
      
    </div>
  );
};

export default TrainingBlock;


