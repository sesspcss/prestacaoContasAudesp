import React from 'react';
import { X } from 'lucide-react';

interface FieldComponentProps {
  label: string;
  value: any;
  onChange: (value: any) => void;
  type?: string;
  options?: { v: string; l: string }[];
  required?: boolean;
  [key: string]: any;
}

export const FieldComponent: React.FC<FieldComponentProps> = ({ 
  label, 
  value, 
  onChange, 
  type = 'text', 
  options, 
  required,
  ...rest
}) => {
  // SELECT - Combobox com opções
  if (type === 'select' && options) {
    return (
      <div className="flex flex-col gap-1">
        <label className="text-[12px] font-bold text-[#333333]">
          {label}
          {required && <span className="text-[#C62828] ml-1">*</span>}
        </label>
        <select
          className="w-full border border-[#D1D5DB] px-3 py-2 rounded text-[13px] bg-white text-[#111111] focus:outline-none focus:border-[#E57373] focus:ring-1 focus:ring-[#E57373] transition-colors"
          value={value || ''}
          onChange={e => onChange(e.target.value)}
          required={required}
        >
          <option value="">Selecione...</option>
          {options.map(opt => (
            <option key={opt.v} value={opt.v}>{opt.l}</option>
          ))}
        </select>
      </div>
    );
  }

  // MULTISELECT - Múltiplas opções (checkboxes compactas)
  if (type === 'multiselect' && options) {
    const selectedArray = Array.isArray(value) ? value : [];
    return (
      <div className="flex flex-col gap-1">
        <label className="text-[12px] font-bold text-[#333333]">
          {label}
          {required && <span className="text-[#C62828] ml-1">*</span>}
        </label>
        <div className="border border-[#D1D5DB] rounded p-2 bg-white flex flex-wrap gap-2">
          {options.map(opt => (
            <label key={opt.v} className="flex items-center gap-1.5 cursor-pointer hover:bg-[#FAFAFA] px-2 py-1 rounded text-[12px] text-[#111111]">
              <input
                type="checkbox"
                checked={selectedArray.includes(opt.v)}
                onChange={e => {
                  if (e.target.checked) {
                    onChange([...selectedArray, opt.v]);
                  } else {
                    onChange(selectedArray.filter(v => v !== opt.v));
                  }
                }}
                className="w-4 h-4 cursor-pointer accent-[#C62828]"
              />
              {opt.l}
            </label>
          ))}
        </div>
      </div>
    );
  }

  // DATE INPUT - Com ícone integrado
  if (type === 'date') {
    return (
      <div className="flex flex-col gap-1">
        <label className="text-[12px] font-bold text-[#333333]">
          {label}
          {required && <span className="text-[#C62828] ml-1">*</span>}
        </label>
        <input
          className="w-full border border-[#D1D5DB] px-3 py-2 rounded text-[13px] bg-white text-[#111111] focus:outline-none focus:border-[#E57373] focus:ring-1 focus:ring-[#E57373] transition-colors"
          value={value || ''}
          onChange={e => onChange(e.target.value)}
          type="date"
          required={required}
          {...rest}
        />
      </div>
    );
  }

  // TEXT/NUMBER INPUT - Padrão
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[12px] font-bold text-[#333333]">
        {label}
        {required && <span className="text-[#C62828] ml-1">*</span>}
      </label>
      <input
        className="w-full border border-[#D1D5DB] px-3 py-2 rounded text-[13px] bg-white text-[#111111] focus:outline-none focus:border-[#E57373] focus:ring-1 focus:ring-[#E57373] transition-colors"
        value={value || ''}
        onChange={e => onChange(type === 'number' ? (e.target.value === '' ? '' : Number(e.target.value)) : e.target.value)}
        type={type}
        required={required}
        {...rest}
      />
    </div>
  );
};

export default FieldComponent;
