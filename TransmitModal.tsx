import React, { useState } from 'react';

// Mapeamento simples de palavras-chave de erro para abas/campos
const ABA_MAP = [
  { key: 'descritor', label: '1. IDENTIFICAÇÃO' },
  { key: 'ajuste', label: '2. AJUSTE' },
  { key: 'empregado', label: '3. EMPREGADOS' },
  { key: 'bens', label: '4. BENS' },
  { key: 'contrato', label: '5. CONTRATOS' },
  { key: 'documento', label: '6. DOCUMENTOS' },
  { key: 'pagamento', label: '7. PAGAMENTOS' },
  { key: 'saldo', label: '8. SALDOS' },
  { key: 'receita', label: '9. RECEITAS' },
  { key: 'ajustes', label: '10. AJUSTES' },
  { key: 'cedido', label: '11. CEDIDOS' },
  { key: 'glosa', label: '12. GLOSAS' },
  { key: 'empenho', label: '13. EMPENHOS' },
  { key: 'atividade', label: '14. ATIVIDADES' },
  { key: 'parecer', label: '15. PARECERES' },
];

function detectarAbaErro(mensagem: string | undefined, validationErrors?: string[]): string[] {
  const erros = (validationErrors && validationErrors.length) ? validationErrors.join(' ') : (mensagem || '');
  const abas: string[] = [];
  ABA_MAP.forEach(({ key, label }) => {
    if (erros.toLowerCase().includes(key)) abas.push(label);
  });
  return abas;
}


interface TransmitModalProps {
  open: boolean;
  status: 'idle' | 'validating' | 'sending' | 'success' | 'error';
  validationErrors?: string[];
  apiError?: string;
  protocolo?: string;
  onClose: () => void;
  onErrorClick?: (field: string) => void;
}


export const TransmitModal: React.FC<TransmitModalProps> = ({ open, status, validationErrors, apiError, protocolo, onClose, onErrorClick }) => {
  const [scale, setScale] = useState(100);

  if (!open) return null;
  let abasErro = detectarAbaErro(apiError, validationErrors);
  // Se erro técnico de validação não encontrada, sugerir aba 1 e suporte
  let orientacaoExtra = '';
  if (apiError && apiError.toLowerCase().includes('validatedocument não encontrado')) {
    abasErro = ['1. IDENTIFICAÇÃO'];
    orientacaoExtra = 'Erro técnico interno: O sistema não encontrou a função de validação. Tente recarregar a página ou contate o suporte.';
  }
  // Função para extrair o campo do erro (ex: "Campo X é obrigatório" -> "Campo X")
  function extractFieldFromError(err: string) {
    // Extrai entre aspas ou até dois pontos, ou primeira palavra relevante
    const match = err.match(/"([^"]+)"|Campo ([^ ]+)/i);
    if (match) return match[1] || match[2];
    return err.split(':')[0].split('é')[0].trim();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded shadow-2xl max-h-[90vh] w-full max-w-2xl relative border border-[#D1D5DB] flex flex-col">
        {/* Cabeçalho fixo */}
        <div className="flex justify-between items-center p-6 border-b border-[#D1D5DB] bg-white sticky top-0 z-10">
          <h2 className="text-2xl font-bold text-[#C62828] border-l-4 border-[#C62828] pl-3">Transmissão AUDESP</h2>
          <div className="flex items-center gap-3">
            {/* Controles de zoom */}
            <div className="flex items-center gap-2 text-sm bg-[#FAFAFA] px-3 py-1 rounded border border-[#D1D5DB]">
              <button
                onClick={() => setScale(Math.max(70, scale - 10))}
                className="px-2 py-1 hover:bg-white text-[#111111] font-bold"
                title="Diminuir"
              >
                −
              </button>
              <span className="w-10 text-center text-[#333333] font-medium">{scale}%</span>
              <button
                onClick={() => setScale(Math.min(130, scale + 10))}
                className="px-2 py-1 hover:bg-white text-[#111111] font-bold"
                title="Aumentar"
              >
                +
              </button>
              <button
                onClick={() => setScale(100)}
                className="px-2 py-1 hover:bg-white text-[#666666] text-xs"
                title="Resetar"
              >
                Reset
              </button>
            </div>
            <button onClick={onClose} className="text-[#333333] hover:text-[#111111] text-2xl font-bold" title="Fechar">×</button>
          </div>
        </div>

        {/* Conteúdo com scroll */}
        <div className="overflow-y-auto flex-1" style={{ transform: `scale(${scale / 100})`, transformOrigin: 'top center' }}>
          <div className="p-6 space-y-4">
            {status === 'validating' && <div className="text-[#333333] mb-4">Validando formulário...</div>}
            {status === 'sending' && <div className="text-[#333333] mb-4">Transmitindo dados para o AUDESP...</div>}
            {status === 'success' && (
              <div className="bg-[#FAFAFA] text-[#2E7D32] p-4 rounded mb-4 border border-[#D1D5DB]">
                <div className="font-bold">Transmissão realizada com sucesso!</div>
                {protocolo && <div>Protocolo: <span className="font-mono text-[#111111]">{protocolo}</span></div>}
              </div>
            )}
            {status === 'error' && apiError && (
              <div className="bg-[#FAFAFA] text-[#C62828] p-4 rounded mb-4 border border-[#D1D5DB]">
                <div className="font-bold">Erro na transmissão:</div>
                <div className="whitespace-pre-line text-[#333333] mt-2">{apiError}</div>
                {abasErro.length > 0 && (
                  <div className="mt-3 text-sm bg-white text-[#111111] rounded p-3 border border-[#D1D5DB]">
                    <b className="text-[#C62828] block mb-1">Verifique as abas/campos:</b>
                    <div className="text-[#333333]">{abasErro.join(', ')}</div>
                  </div>
                )}
                {orientacaoExtra && (
                  <div className="mt-3 text-sm bg-white text-[#333333] rounded p-3 border border-[#D1D5DB]">
                    {orientacaoExtra}
                  </div>
                )}
              </div>
            )}
            {validationErrors && validationErrors.length > 0 && (
              <div className="bg-[#FAFAFA] text-[#333333] p-4 rounded mb-4 border border-[#D1D5DB]">
                <div className="font-bold mb-3 text-[#C62828]">Corrija os seguintes campos:</div>
                <ul className="list-disc pl-6 space-y-2">
                  {validationErrors.map((err, i) => (
                    <li key={i} className="text-[#333333]">
                      <button
                        className="text-[#C62828] hover:text-[#B71C1C] underline bg-none border-none cursor-pointer p-0 text-left"
                        onClick={() => onErrorClick && onErrorClick(extractFieldFromError(err))}
                      >
                        {err}
                      </button>
                    </li>
                  ))}
                </ul>
                {abasErro.length > 0 && (
                  <div className="mt-3 text-sm bg-white text-[#111111] rounded p-3 border border-[#D1D5DB]">
                    <b className="text-[#C62828] block mb-1">Verifique as abas/campos:</b>
                    <div className="text-[#333333]">{abasErro.join(', ')}</div>
                  </div>
                )}
              </div>
            )}
            {status === 'idle' && <div className="text-[#666666]">Pronto para transmitir.</div>}
          </div>
        </div>
      </div>
    </div>
  );
};
